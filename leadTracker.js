let myLeads = []
let oldLeads = []
const inputEl = document.getElementById("input-el")
const saveBtnEl = document.getElementById("save-btn")
const ulEl = document.getElementById("ul-el")
const leadsFromLocalStorage = JSON.parse(localStorage.getItem("myLeads"))
const deleteBtnEl = document.getElementById("delete-btn")
const tabBtnEl = document.getElementById("tab-btn")

if (leadsFromLocalStorage) {
    myLeads = leadsFromLocalStorage
    render(myLeads)
}

tabBtnEl.addEventListener("click", function() {
    browser.tabs.query({active: true, currentWindow: true})
        .then(function(tabs) {
            myLeads.push(tabs[0].url);
            render(myLeads);
            inputEl.value = "";
            localStorage.setItem("myLeads", JSON.stringify(myLeads));
        })
        .catch(function(error) {
            console.error(`Error querying tabs: ${error}`);
        });
});

saveBtnEl.addEventListener("click", function() {
    if (inputEl.value === "") {
        return
    } else {
        myLeads.push(inputEl.value)
        render(myLeads)
        inputEl.value = ""
        localStorage.setItem("myLeads", JSON.stringify(myLeads))
    }
})

deleteBtnEl.addEventListener("click", function() {
    localStorage.clear()
    myLeads = [""]
    render(myLeads)
})

function render(leads) {
    let listItems = ""
    for(let i=0; i<leads.length; i++) {
        listItems += `<li>
                        <a target='_blank' href='${leads[i]}'>
                        ${leads[i]}
                        </a>
                      </li>`
        ulEl.innerHTML = listItems
    }
}