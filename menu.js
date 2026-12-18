(() => {
  const languages = document.querySelector(".languages")
  document.addEventListener("click", event => {
    if (!languages.contains(event.target)) languages.open = false
  })
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && languages.open) {
      languages.open = false
      languages.querySelector("summary").focus()
    }
  })
  languages.addEventListener("focusout", event => {
    if (event.relatedTarget && !languages.contains(event.relatedTarget)) languages.open = false
  })
})()
