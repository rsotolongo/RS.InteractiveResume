// The ShortBio build hashes its entry file name, so the glob finds the one entry in the submodule.
const entries = Object.values(
  import.meta.glob('../../vendor/RS.ResumeApps/ShortBio/browser/main-*.js'),
)

export async function loadShortBio(): Promise<void> {
  if (entries.length !== 1) {
    throw new Error(
      `Expected one ShortBio entry in vendor/RS.ResumeApps, found ${entries.length}. Run git submodule update --init.`,
    )
  }
  await entries[0]()
  await Promise.race([customElements.whenDefined('short-bio'), elementTimeout()])
}

// A ShortBio build that predates the custom element never defines short-bio, so stop waiting.
function elementTimeout(): Promise<never> {
  return new Promise((_, reject) =>
    window.setTimeout(
      () =>
        reject(
          new Error(
            'The ShortBio build did not define <short-bio>. Run git submodule update --remote vendor/RS.ResumeApps.',
          ),
        ),
      5000,
    ),
  )
}
