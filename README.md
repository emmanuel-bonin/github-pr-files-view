# github-pr-files-view

Chrome extensions that allows to either `view all`, `unview all` or `switch all` files view state on a Github Pull Request file change view.

## Installation

The extension has not been packaged yet, so to install it:

1. Clone the repository
2. Navigate to `chrome://extensions`
3. Activate the `Developer mode` at the top right corner
4. Click the `Load unpacked` button at the top left corner
5. Load the repository you cloned

## Known issues and other stuff

- The extension has not been registered nor packaged
- There is not image in the extension list
- It works on the new Github PR page (`/pull/<number>/changes`), files not yet loaded by Github are loaded automatically before the action
- It relies on the Github "Viewed" button (`data-telemetry-action="pull_requests.diff.toggle_viewed"`), so a next Github frontend update can break it again
