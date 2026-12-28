import QtQuick

Item {
  id: root

  property real time: 0
  property int fps: 30
  property var colors: ({})
  property string branding: ""

  ShaderEffect {
    anchors.fill: parent
    blending: false
    property color uBg: root.colors.background ?? "#121212"
    property color uFg: root.colors.foreground ?? "#bebebe"
    property color uAccent: root.colors.accent ?? "#e68e0d"
    property color uWarm: root.colors.yellow ?? root.colors.orange ?? root.colors.accent ?? "#d4a24c"
    property real uTime: root.time % 3600.0
    property real uAspect: width / Math.max(1, height)
    fragmentShader: "topograph.frag.qsb"
  }

  Text {
    anchors.left: parent.left
    anchors.bottom: parent.bottom
    anchors.leftMargin: Math.round(root.height * 0.032)
    anchors.bottomMargin: Math.round(root.height * 0.032)
    textFormat: Text.PlainText
    text: "TOPOGRAPH"
    font.family: "monospace"
    font.pixelSize: Math.max(10, Math.round(root.height * 0.013))
    font.letterSpacing: Math.max(2, root.height * 0.004)
    color: root.colors.foreground ?? "#bebebe"
    opacity: 0.55
  }
}
