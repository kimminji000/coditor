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

// Add Jenkins update center (using default official update center)
def officialUpdateSite = new UpdateSite(
    "default",
    "https://updates.jenkins.io/update-center.json"
)

updateCenter.getSites().add(officialUpdateSite)

println("Update center configured to use: https://updates.jenkins.io/update-center.json")

// Save the configuration
jenkins.save()

println("=== Update Center Configuration Complete ===")
