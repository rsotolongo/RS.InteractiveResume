// The FullBio build hashes its entry file name, so the glob finds the one entry in the submodule.
const entries = Object.values(
  import.meta.glob('../../vendor/RS.ResumeApps/FullBio/browser/main-*.js'),
)

export async function loadFullBio(): Promise<void> {
  if (entries.length !== 1) {
    throw new Error(
      `Expected one FullBio entry in vendor/RS.ResumeApps, found ${entries.length}. Run git submodule update --init.`,
    )
  }
  await entries[0]()
  await Promise.race([customElements.whenDefined('full-bio'), elementTimeout()])
}

function elementTimeout(): Promise<never> {
  return new Promise((_, reject) =>
    window.setTimeout(
      () =>
        reject(
          new Error(
            'The FullBio build did not define <full-bio>. Run git submodule update --remote vendor/RS.ResumeApps.',
          ),
        ),
      5000,
    ),
  )
}
