let body =document.querySelector("body")
for (let i = 0; i < data.results.length; i++) {
    body.innerHTML += `
        <div id='element' >
                <img src='${data.results[i].picture.large}' >
                <h3 id="user">${data.results[i].login.username}</h3>
                <h1>${data.results[i].name.first} ${data.results[i].name.last}</h1>
                <h3>Age: ${data.results[i].dob.age}</h3>
                <h3>From :${data.results[i].location.city}  ${data.results[i].location.state} ,${data.results[i].location.country}</h3>
                <h3>Gender : ${data.results[i].gender}</h3>
                <h3>Email: ${data.results[i].email}</h3>
        </div>
    `
    
}


