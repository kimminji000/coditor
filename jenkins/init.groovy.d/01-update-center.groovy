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

// Add Jenkins update center (using Japan mirror for faster access)
def officialUpdateSite = new UpdateSite(
    "default",
    "https://ftp.yz.yamagata-u.ac.jp/pub/misc/jenkins/updates/update-center.json"
)

updateCenter.getSites().add(officialUpdateSite)

println("Update center configured to use: https://ftp.yz.yamagata-u.ac.jp/pub/misc/jenkins/updates/update-center.json")

// Force update center to check for updates
updateCenter.doCheckUpdatesServer()

println("=== Update Center Configuration Complete ===")
