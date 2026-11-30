let assignments = JSON.parse(localStorage.getItem("assignments")) || [];
let form = document.getElementById("assignment-form");
let list = document.getElementById("assignment-list");

// 1. Add Assignment
form.addEventListener("submit", function(e) {
    e.preventDefault();
    let a = {
        code: document.getElementById("course-code").value,
        course: document.getElementById("course-name").value,
        title: document.getElementById("title").value,
        date: document.getElementById("due-date").value,
        priority: document.getElementById("priority").value,
        details: document.getElementById("details").value
    };
    if (new Date(a.date) <= new Date()) {
        document.getElementById("error-message").textContent = "Enter future deadline!";
        return;
    }
    assignments.push(a);
    localStorage.setItem("assignments", JSON.stringify(assignments));
    form.reset();
    document.getElementById("error-message").textContent = "";
    display();
});

// 2. Display and Sort Assignments
function display() {
    list.innerHTML = "";
    assignments.sort((a,b) => new Date(a.date)-new Date(b.date));
    for (let i=0; i<assignments.length; i++) {
        let a = assignments[i];
        let card = document.createElement("div");
        card.className = "card " + a.priority;
        card.innerHTML = "<h3>"+a.title+"</h3><p>"+a.code+" - "+a.course+"</p><p>Deadline: "+new Date(a.date).toLocaleString()+"</p><p>Priority: "+a.priority+"</p><p>Details: "+(a.details || "None")+"</p>"+(new Date(a.date)<new Date()?'<p class="overdue">OVERDUE</p>':"");
        let btn = document.createElement("button");
        btn.textContent = "Delete";
        btn.className = "delete-btn";
        btn.onclick = function() {
            assignments.splice(i,1);
            localStorage.setItem("assignments",JSON.stringify(assignments));
            display();
        };
        card.appendChild(btn);
        list.appendChild(card);
    }
    update();
}

// 3. Next Deadline Countdown
function update() {
    let upcoming = assignments.filter(a => new Date(a.date)>new Date());
    upcoming.sort((a,b) => new Date(a.date)-new Date(b.date));
    let a = upcoming[0];
    document.getElementById("next-title").textContent = a ? a.title : "No upcoming assignments";
    document.getElementById("next-course").textContent = a ? a.code+" - "+a.course : "";
    let time = a ? new Date(a.date)-new Date() : 0;
    let ids = ["days","hours","minutes","seconds"];
    let values = [86400000,3600000,60000,1000];
    for (let i=0; i<4; i++) {
        let n = Math.floor(time/values[i]);
        document.getElementById(ids[i]).textContent = n%(i==0?Infinity:i==1?24:60);
    }
}

// 4. Live Update
setInterval(display,1000);
display();
