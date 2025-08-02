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
  return () => {}
}
