const source = `${import.meta.env.BASE_URL}vendor/RS.ResumeApps/PortfolioLanding/portfolio-landing.js`

let loading: Promise<void> | undefined

function addScript(): Promise<void> {
  return new Promise((resolve, reject) => {
    const script = document.createElement('script')
    script.src = source
    script.onload = () => resolve()
    script.onerror = () => {
      script.remove()
      loading = undefined
      reject(new Error('Could not load portfolio-landing.js. Run git submodule update --init.'))
    }
    document.head.append(script)
  })
}

export function loadPortfolioLanding(): Promise<void> {
  loading ??= addScript()
  return loading
}
