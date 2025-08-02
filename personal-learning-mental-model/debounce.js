// Normal Function Search

function search(query) {
  // Perform API call
  console.log(`Searching for: ${query}`)
}

// Mimic each key stroke and for each key-stroke function is invoked (in turn the function makes an API call | n/w heavy task)

search('L')
search('Le')
search('Lea')
search('Lear')
search('Learn')
search('Learn ')
search('Learn j')
search('Learn js')

/** --- Let's think of a scenario where we can delay the API call until user stops briefly |
 * First Idea: return a new function from the debounce function
 * --- */
const searchWithDebounce = debounce(search, 1000)

searchWithDebounce('L')
searchWithDebounce('Le')
searchWithDebounce('Lea')
searchWithDebounce('Lear')
searchWithDebounce('Learn')
searchWithDebounce('Learn ')
searchWithDebounce('Learn j')
searchWithDebounce('Learn js')

// Agar user ki typing mai aik second ka delay aata hai, toh hi ham call karain gai

function debounce(fn, delay) {
  let timerID
  return (...args) => {
    // think of ...args as input, As long as the input is coming, we clearTimeout, but in case no input is key-pressed by the user(for certain amount of time ---more than delayed time, we set new timer and call the method)

    clearTimeout(timerID)
    timerID = setTimeout(() => {
      //   call fxn with the given ars
      fn(...args)
    }, delay)
  }
}

/* ---
function debounce(fn, delay) {
  let timerID
  return (...args) => {
    clearTimeout(timerID)
    timerID = setTimeout(() => {
      fn(...args)
    }, delay)
  }
}
--- */
