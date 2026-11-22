document.getElementById("feedbackForm").onsubmit = async function (event) {
    event.preventDefault();

    let type = event.target.elements.type.value;
    let where = event.target.elements.where.value;
    let content = event.target.elements.content.value;

    var body = JSON.stringify({
        type: type,
        where: where,
        content: content
    });

    var token = localStorage.getItem('jwtToken');

    try {
        let response = await fetch('http://localhost:8080/feedback/send', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': token
            },
            body: body
        });

        if (!response.ok) {
            if (response.status === 400) {
                let errorData = await response.json();
                throw new Error(errorData.message || "Hibás kérés.");
            } else {
                throw new Error("Ismeretlen hiba történt.");
            }
        }

        alert('Feedback sikeresen el lett küldve!');
        
    } catch (error) {
        alert('Hiba történt: ' + error.message);
    }
};