#include <jni.h>
#include "fileopenerOnLoad.hpp"

JNIEXPORT jint JNICALL JNI_OnLoad(JavaVM* vm, void*) {
  return margelo::nitro::fileopener::initialize(vm);
}
