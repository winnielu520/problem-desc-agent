document.addEventListener('DOMContentLoaded', () => {
    const generateBtn = document.getElementById('generateBtn');
    const userInput = document.getElementById('userInput');
    const resultContainer = document.getElementById('resultContainer');
    const loader = document.getElementById('loader');

    generateBtn.addEventListener('click', async () => {
        const question = userInput.value.trim();
        if (!question) {
            alert('Please enter a question or topic.');
            return;
        }

        // Show loader and clear previous results
        loader.classList.remove('hidden');
        resultContainer.style.display = 'block';
        resultContainer.innerHTML = ''; // Clear previous content
        resultContainer.appendChild(loader);


        try {
            const response = await fetch('/generate-description', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ question }),
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const data = await response.json();
            
            // Hide loader and display results
            loader.classList.add('hidden');
            displayResult(data.description);

        } catch (error) {
            console.error('Error:', error);
            loader.classList.add('hidden');
            resultContainer.innerHTML = '<p style="color: red;">Failed to generate description. Please try again.</p>';
        }
    });

    function displayResult(description) {
        resultContainer.innerHTML = ''; // Clear loader

        for (const [key, value] of Object.entries(description)) {
            const title = key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase());
            
            const sectionTitle = document.createElement('h2');
            sectionTitle.textContent = title;
            resultContainer.appendChild(sectionTitle);

            if (Array.isArray(value) && value.length > 0) {
                const ul = document.createElement('ul');
                value.forEach(item => {
                    const li = document.createElement('li');
                    li.textContent = item;
                    ul.appendChild(li);
                });
                resultContainer.appendChild(ul);
            } else if (typeof value === 'string' && value) {
                const p = document.createElement('p');
                p.textContent = value;
                resultContainer.appendChild(p);
            }
        }
    }
});
