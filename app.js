console.log('Hello World!')
let UserName = "Nameless"
let TimesResumeDownloaded = 0
let Deadline = new Date(2042-6-9)
let CurrentDate = new Date(1-1-1)
let UserSkills = []

let ProjectTitle = ["Project SeiCARDS", "Unnamed shoot em up game", "Project that doesn't exist simulator"]
let TitleIDs = ["project-title-1","project-title-2","project-title-3"]

let ProjectDescription = ["This was a little card game that I made in the <b>Godot</b> engine. It taught a lot about the entire process of making <b>video games</b> and I now know how to code in <u>GDScript</u> because of it", "This is the <i>project</i> that I am currently sinking my time into. It is a game in the <i>shoot em up</i> genre, which I making in the Godot engine. This time, I am using the <u>C#</u> language to code all of its features", "This is a project that I am also working on that is about a guy who has to make up a project that doesn't exist and having to flub his way through work by pretending to work on it"]
let DescriptionIDs = ["project-text-1","project-text-2","project-text-3"]

let ProjectDeadline = ["2025-7-30", "2026-2-16", "2026-3-8"]
let DeadlineIDs = ["project-deadline-1","project-deadline-2","project-deadline-3"]
let PassedIDs = ["project-passed-1","project-passed-2","project-passed-3"]

let TableColumnOne = ["Bernard Black Elementary","Sun Valley Academy","Heritage Academy Laveen"]
let TableColumnTwo = ["6 Years","3 Years","4 Years"]
let TableColumnThree = ["It Sucked","Still Sucked","It was alright"]

UpdateProjects()
Greeting()

function Greeting(){
    UserName = prompt("What is the owner's name?")
    alert("Wassup you! The name's " + UserName + ", and this is my portfolio!")
}

function CalculateDeadline(){
    CurrentDate = Date.now()
    Deadline = new Date(prompt("What is the due date? (Format: year-month-day)"))
    alert(Math.ceil((Deadline - CurrentDate) / 86400000))
}

function DownloadButtonPressed(){
    if (TimesResumeDownloaded <= 0){
        alert("Resume Downloaded Successfully!")
    }
    TimesResumeDownloaded += 1
    var DownloadCounter = document.getElementById("download-counter")
    DownloadCounter.textContent = "Times Downloaded: " + TimesResumeDownloaded
}

function RecordSkill(){
    UserSkills.push(document.getElementById("skill").value)
    alert(UserSkills)
}

function UpdateProjects(){
    for (ProjectNumber = 0; ProjectNumber < 3; ProjectNumber++){
        var TitleText = document.getElementById(TitleIDs[ProjectNumber])
        var DescriptionText = document.getElementById(DescriptionIDs[ProjectNumber])
        var DeadlineText = document.getElementById(DeadlineIDs[ProjectNumber])
        var PassedText = document.getElementById(PassedIDs[ProjectNumber])

        TitleText.textContent = ProjectTitle[ProjectNumber]
        DescriptionText.textContent = ProjectDescription[ProjectNumber]
        DeadlineText.textContent = ProjectDeadline[ProjectNumber]

        CurrentDate = Date.now()
        if (CurrentDate > ProjectDeadline[ProjectNumber]){
            PassedText.textContent = "Ongoing"
        }
        else{
            PassedText.textContent = "Completed"
        }
    }
}

function CreateTable(){
    var Table = document.getElementById("school-table")
    for (TableRow = 0; TableRow < 3; TableRow++){
        var NextRow = Table.insertRow()

        var CellOne = NextRow.insertCell(0)
        var CellTwo = NextRow.insertCell(1)
        var CellThree = NextRow.insertCell(2)

        CellOne.textContent = TableColumnOne[TableRow]
        CellTwo.textContent = TableColumnTwo[TableRow]
        CellThree.textContent = TableColumnThree[TableRow]
    }
}