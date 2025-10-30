import jenkins.model.Jenkins
import hudson.model.UpdateSite
import hudson.model.UpdateCenter

println("=== Configuring Jenkins Update Center ===")

def jenkins = Jenkins.instance
def updateCenter = jenkins.getUpdateCenter()

// Remove existing update sites
updateCenter.getSites().each { site ->
    println("Removing existing update site: ${site.getId()}")
    updateCenter.getSites().remove(site)
}

// Add Jenkins update center (using mirror for faster access)
def officialUpdateSite = new UpdateSite(
    "default",
    "https://raw.githubusercontent.com/lework/jenkins-update-center/master/updates/tencent/update-center.json"
)

updateCenter.getSites().add(officialUpdateSite)

println("Update center configured to use: https://raw.githubusercontent.com/lework/jenkins-update-center/master/updates/tencent/update-center.json")

// Force update center to check for updates
updateCenter.doCheckUpdatesServer()

println("=== Update Center Configuration Complete ===")
