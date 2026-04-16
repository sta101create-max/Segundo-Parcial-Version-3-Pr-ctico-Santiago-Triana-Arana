const postCandidateBtn = document.getElementById("postCandidateBtn");
const candidateNameInput = document.getElementById("candidateName");
const candidateEmailInput = document.getElementById("candidateEmail");

postCandidateBtn.addEventListener('click', async function () {
    const data = {
        name: candidateNameInput.value,
        email: candidateEmailInput.value
    };

    try {
        const response = await fetch('/candidates', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(data)
        });

        const message = await response.text();
        document.getElementById('candidateResult').innerText = message;

    } catch (error) {
        console.error('Error:', error);
    }
});

const postApplicationBtn = document.getElementById("postApplicationBtn");
const candidateIdInput = document.getElementById("candidateId");
const jobIdInput = document.getElementById("jobId");

postApplicationBtn.addEventListener('click', async function () {
    const data = {
        candidate_id: candidateIdInput.value,
        job_id: jobIdInput.value
    };

    try {
        const response = await fetch('/postulations', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(data)
        });

        const message = await response.text();
        document.getElementById('applicationResult').innerText = message;

    } catch (error) {
        console.error('Error:', error);
    }
});

const getApplicationBtn = document.getElementById("getApplicationBtn");
const applicationIdInput = document.getElementById("applicationId");

getApplicationBtn.addEventListener('click', async function () {
    const id = applicationIdInput.value;

    try {
        const response = await fetch(`/postulations/${id}`);
        const data = await response.json();

        const container = document.getElementById('applicationResultList');
        container.innerHTML = '';

        if (!data || Object.keys(data).length === 0) {
            container.innerHTML = '<li>No application found</li>';
            return;
        }

        Object.entries(data).forEach(([key, value]) => {
            const li = document.createElement('li');
            li.textContent = `${key}: ${value}`;
            container.appendChild(li);
        });

    } catch (error) {
        console.error('Error:', error);
    }
});