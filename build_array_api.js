const url = 
`https://matthew-dean-brown.github.io/lifechoices_api/`
const TODAY = new Date("2026-12-01")


async function fetchData() {
  const response = await fetch(url)

  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`)
  }

  return response.json()
}

function getMemberName(member) {
  if (!member) return "Unknown Member"
  const fullName = [member.firstName, member.lastName].filter(Boolean).join(" ").trim()
  return fullName || member.name || "Unknown Member"
}

async function buildArraysFromApi() {
  try {
    const data = await fetchData()

    const books = Array.isArray(data?.books) ? data.books : []
    const members = Array.isArray(data?.members) ? data.members : []
    const loans = Array.isArray(data?.loans) ? data.loans : []

// TODO: Create an empty array and use forEach() and push() to fill it with { title, genre } objects from the books
    
const bookTitlesAndGenres = []
    books.forEach((book) => {
      bookTitlesAndGenres.push({
        title: book.title,
        genre: book.genre,
      })
    })
    console.log("1. Books ({ title, genre }):", bookTitlesAndGenres)

// TODO: Use map() to build an array of member full names
    
const memberFullNames = members.map((member) => getMemberName(member))
    console.log("2. Member full names:", memberFullNames)

// TODO: Build an array of the books that are out of stock (available is 0)
    
const uniqueGenres = []
    books.forEach((book) => {
      if (book.genre && !uniqueGenres.includes(book.genre)) {
        uniqueGenres.push(book.genre)
      }
    })
    console.log("3. Unique genres:", uniqueGenres)
    
    const outOfStockBooks = books.filter((book) => Number(book.available) === 0)
    console.log("4. Out of stock books:", outOfStockBooks)

// TODO: Build an array of overdue loans: not yet returned and due before today
    
    const overdueLoans = loans.filter((loan) => {
      const notReturned = !loan.returned
      const dueDate = new Date(loan.due)
      const dueBeforeToday = !Number.isNaN(dueDate.getTime()) && dueDate < TODAY
      return notReturned && dueBeforeToday
    })
    console.log("5. Overdue loans:", overdueLoans)

// TODO: Combine the members and loans to build an array of { name, totalLoans } objects

    const memberLoanSummary = members.map((member) => {
      const name = getMemberName(member)
      const totalLoans = loans.filter(
        (loan) => String(loan.memberId) === String(member.id)
      ).length

      return {
        name,
        totalLoans,
      }
    })
    console.log("6. Member loan summary ({ name, totalLoans }):", memberLoanSummary)

// BONUS TODO: Use template literals to display one of your arrays as an HTML list on a web page
    
   if (typeof document !== "undefined") {
      const output = document.getElementById("output")
      if (output) {
        output.innerHTML = `
          <h2>Member Loan Summary</h2>
          <ul>
            ${memberLoanSummary
              .map((item) => `<li>${item.name}: ${item.totalLoans} loan(s)</li>`)
              .join("")}
          </ul>
        `
      }
    }
  } catch (error) {
    console.error("Error building arrays from API:", error)
  }
}

buildArraysFromApi()

