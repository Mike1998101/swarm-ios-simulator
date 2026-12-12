import UIKit
import WebKit

// Serves the bundled game from app://aionline/... so ES modules and fetch work (file:// does not allow them).
final class GameSchemeHandler: NSObject, WKURLSchemeHandler {
    let root: URL
    init(root: URL) { self.root = root.standardizedFileURL }

    static func mime(_ ext: String) -> String {
        switch ext.lowercased() {
        case "html": return "text/html; charset=utf-8"
        case "js", "mjs": return "text/javascript; charset=utf-8"
        case "css": return "text/css; charset=utf-8"
        case "json": return "application/json"
        case "wasm": return "application/wasm"
        case "png": return "image/png"
        case "jpg", "jpeg": return "image/jpeg"
        case "svg": return "image/svg+xml"
        case "mp3": return "audio/mpeg"
        case "ogg": return "audio/ogg"
        case "wav": return "audio/wav"
        case "ttf": return "font/ttf"
        case "woff2": return "font/woff2"
        case "glb": return "model/gltf-binary"
        default: return "application/octet-stream"
        }
    }

    func webView(_ webView: WKWebView, start task: WKURLSchemeTask) {
        guard let url = task.request.url else { return }
        var path = url.path.removingPercentEncoding ?? url.path
        if path.isEmpty || path == "/" { path = "/index.html" }
        let file = root.appendingPathComponent(path).standardizedFileURL
        guard file.path.hasPrefix(root.path), let data = try? Data(contentsOf: file, options: .mappedIfSafe) else {
            let r = HTTPURLResponse(url: url, statusCode: 404, httpVersion: "HTTP/1.1", headerFields: nil)!
            task.didReceive(r); task.didReceive(Data()); task.didFinish(); return
        }
        let total = data.count
        var start = 0, end = max(total - 1, 0), status = 200
        var headers = ["Content-Type": GameSchemeHandler.mime(file.pathExtension), "Accept-Ranges": "bytes", "Access-Control-Allow-Origin": "*"]
        // Audio and video ask for byte ranges.
        if total > 0, let range = task.request.value(forHTTPHeaderField: "Range"), range.hasPrefix("bytes=") {
            let parts = range.dropFirst(6).split(separator: "-", omittingEmptySubsequences: false)
            if let s = Int(parts[0]) { start = min(s, total - 1) }
            if parts.count > 1, let e = Int(parts[1]) { end = min(e, total - 1) }
            status = 206
            headers["Content-Range"] = "bytes \(start)-\(end)/\(total)"
        }
        let body = total == 0 ? Data() : data.subdata(in: start..<(end + 1))
        headers["Content-Length"] = "\(body.count)"
        let r = HTTPURLResponse(url: url, statusCode: status, httpVersion: "HTTP/1.1", headerFields: headers)!
        task.didReceive(r); task.didReceive(body); task.didFinish()
    }
    func webView(_ webView: WKWebView, stop task: WKURLSchemeTask) {}
}

final class GameViewController: UIViewController, WKScriptMessageHandler, WKNavigationDelegate, WKUIDelegate {
    var web: WKWebView!

    // Same name the Android app uses, so the game code does not change. No ads on iPhone yet.
    static let bridge = """
    window.Android = {
      openExternal: function(u){ window.webkit.messageHandlers.native.postMessage({t:'open',u:String(u)}); },
      showInterstitial: function(){ window.webkit.messageHandlers.native.postMessage({t:'ad'}); },
      showRewarded: function(){ window.webkit.messageHandlers.native.postMessage({t:'rewarded'}); },
      iapAvailable: function(){ return false; }, buyRemoveAds: function(){}, restorePurchases: function(){}
    };
    """

    override func viewDidLoad() {
        super.viewDidLoad()
        view.backgroundColor = UIColor(red: 0.02, green: 0.03, blue: 0.06, alpha: 1)
        let www = Bundle.main.resourceURL!.appendingPathComponent("www")
        let cfg = WKWebViewConfiguration()
        cfg.setURLSchemeHandler(GameSchemeHandler(root: www), forURLScheme: "app")
        cfg.allowsInlineMediaPlayback = true
        cfg.mediaTypesRequiringUserActionForPlayback = []
        let uc = WKUserContentController()
        uc.addUserScript(WKUserScript(source: GameViewController.bridge, injectionTime: .atDocumentStart, forMainFrameOnly: true))
        uc.add(self, name: "native")
        cfg.userContentController = uc
        web = WKWebView(frame: view.bounds, configuration: cfg)
        web.autoresizingMask = [.flexibleWidth, .flexibleHeight]
        web.scrollView.contentInsetAdjustmentBehavior = .never
        web.scrollView.bounces = false
        web.isOpaque = false
        web.backgroundColor = view.backgroundColor
        web.navigationDelegate = self
        web.uiDelegate = self
        view.addSubview(web)
        web.load(URLRequest(url: URL(string: "app://aionline/index.html")!))
    }

    func js(_ code: String) { DispatchQueue.main.asyncAfter(deadline: .now() + 0.2) { self.web.evaluateJavaScript(code, completionHandler: nil) } }

    func userContentController(_ c: WKUserContentController, didReceive m: WKScriptMessage) {
        guard let d = m.body as? [String: Any], let t = d["t"] as? String else { return }
        switch t {
        case "open":
            if let s = d["u"] as? String, let u = URL(string: s), u.scheme == "https" { UIApplication.shared.open(u) }
        case "ad":
            js("window.AdMobBridge&&window.AdMobBridge.notifyNativeAdClosed&&window.AdMobBridge.notifyNativeAdClosed();window.SBAdDone&&window.SBAdDone()")
        case "rewarded":
            js("window.SBRewardDone&&window.SBRewardDone(false)")
        default: break
        }
    }

    // Links that leave the game open in Safari.
    func webView(_ w: WKWebView, decidePolicyFor a: WKNavigationAction, decisionHandler: @escaping (WKNavigationActionPolicy) -> Void) {
        if let u = a.request.url, u.scheme == "https" || u.scheme == "http" { UIApplication.shared.open(u); decisionHandler(.cancel); return }
        decisionHandler(.allow)
    }
    func webView(_ w: WKWebView, createWebViewWith c: WKWebViewConfiguration, for a: WKNavigationAction, windowFeatures f: WKWindowFeatures) -> WKWebView? {
        if let u = a.request.url, u.scheme == "https" { UIApplication.shared.open(u) }
        return nil
    }

    override var prefersStatusBarHidden: Bool { true }
    override var prefersHomeIndicatorAutoHidden: Bool { true }
}

@main
final class AppDelegate: UIResponder, UIApplicationDelegate {
    var window: UIWindow?
    func application(_ app: UIApplication, didFinishLaunchingWithOptions o: [UIApplication.LaunchOptionsKey: Any]?) -> Bool {
        window = UIWindow(frame: UIScreen.main.bounds)
        window?.rootViewController = GameViewController()
        window?.makeKeyAndVisible()
        UIApplication.shared.isIdleTimerDisabled = true
        return true
    }
}
