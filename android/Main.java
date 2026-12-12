package com.aybad.lostandrich;
import android.webkit.*;
public class Main extends android.app.Activity {
 public void onCreate(android.os.Bundle state){
 super.onCreate(state);
 WebView w=new WebView(this);
 w.getSettings().setJavaScriptEnabled(true);
 w.getSettings().setDomStorageEnabled(true);
 w.getSettings().setAllowFileAccess(true);
 w.setWebViewClient(new WebViewClient(){
 public boolean shouldOverrideUrlLoading(WebView w,String u){return true;}
 });
 setContentView(w);
 w.loadUrl("file:///android_asset/index.html");
 }
}
