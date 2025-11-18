import jenkins.model.Jenkins
import jenkins.model.JenkinsLocationConfiguration

println("=== Configuring Jenkins Location (URL) ===")

def jenkins = Jenkins.instance
def jlc = JenkinsLocationConfiguration.get()

// Jenkins URL 설정 (개발 환경)
String jenkinsUrl = "https://dev.ssarchive.site/jenkins/"
jlc.setUrl(jenkinsUrl)

println("Jenkins URL configured: ${jenkinsUrl}")

// 변경사항 저장
jlc.save()
jenkins.save()

println("=== Jenkins Location Configuration Complete ===")
