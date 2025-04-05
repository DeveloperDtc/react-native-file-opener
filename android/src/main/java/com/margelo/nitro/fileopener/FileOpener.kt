package com.margelo.nitro.fileopener
  
import com.facebook.proguard.annotations.DoNotStrip

@DoNotStrip
class FileOpener : HybridFileOpenerSpec() {
  override fun multiply(a: Double, b: Double): Double {
    return a * b
  }
}
