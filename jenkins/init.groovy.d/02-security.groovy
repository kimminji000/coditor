import jenkins.model.Jenkins
import hudson.security.HudsonPrivateSecurityRealm
import hudson.security.FullControlOnceLoggedInAuthorizationStrategy
import jenkins.model.IdStrategy

println("=== Configuring Jenkins Global Security ===")

def jenkins = Jenkins.instance

// Jenkins 데이터베이스를 사용한 사용자 인증 설정
def securityRealm = new HudsonPrivateSecurityRealm(false)
jenkins.setSecurityRealm(securityRealm)
println("Security Realm configured: HudsonPrivateSecurityRealm")

// 로그인한 사용자에게만 권한 부여 (익명 사용자는 읽기 권한 없음)
def authorizationStrategy = new FullControlOnceLoggedInAuthorizationStrategy()
authorizationStrategy.setAllowAnonymousRead(false)
jenkins.setAuthorizationStrategy(authorizationStrategy)
println("Authorization Strategy configured: FullControlOnceLoggedInAuthorizationStrategy with anonymous read disabled")

// 변경사항 저장
jenkins.save()

println("=== Global Security Configuration Complete ===")
println("NOTE: Login is now REQUIRED to access Jenkins")
println("NOTE: Admin user must be created through the Jenkins setup wizard or manually")
