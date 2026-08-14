//! GoodOMen deliberately exposes no privileged commands to the web view.
//! The UI is local-only and has no network or filesystem permissions.

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .run(tauri::generate_context!())
        .expect("error while running GoodOMen");
}
