const button = "Added Button In The Website"
console.log(button)

const login ="Login Page Added"
console.log("Login Page Added")

const footer = "Footer Added In Our Website"
console.log(footer)
const payment = "Integrated the Payment Gateway"
console.log(payment)

const upi = "Incregrated UPI Payment"
console.log(upi)


// Git Rebase — Complete Summary
// 📌 Definition

    // Git rebase is a command used to move or replay commits of a
    // feature branch on top of another branch (usually main) to 
    // create a clean linear history.

// ⚙️ Commands
    // git checkout feature
    // git rebase main

// If conflict occurs Solve Them:
    // git add .
    // git rebase --continue

// Other commands:
    // git rebase --abort   # cancel rebase
    // git rebase --skip    # skip bad commit


// 🔁 Flow
    // main:
        // A → B → C

    // feature:
        // A → B → D → E


    // After rebase:
    // main:
        // A → B → C

    // feature:
        // A → B → C → D' → E'


        
    // 🧠 How it works
    // Git takes feature commits
    // Moves them on top of latest main
    // Rewrites commit history (D → D', E → E')
    // Continues automatically after fixing conflicts




//  Important Points
    // Rebase does NOT update main automatically
    // After rebase, we usually still merge into main
    // Do NOT use git commit during rebase conflicts
    // Always use git add + git rebase --continue



console.log("Upadated The Code")
console.log("I Am Learning Git Hub")


console.log("I Fix Bug Of Payment Code")