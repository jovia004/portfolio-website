import 'package:flutter/services.dart';

/// Stub for non-web platforms: resume download is only supported on web.
void triggerResumeDownload(ByteData byteData) {
  // No-op on mobile/desktop; portfolio is primarily web.
}
