const http = require('http');

// Отримуємо порт з аргументів командного рядка (наприклад, 3000), або використовуємо 3000 за замовчуванням
const port = process.argv[2] || 3000;

const server = http.createServer((req, res) => {
    // Перевіряємо, чи це POST-запит на потрібний ендпоінт
    if (req.method === 'POST' && req.url === '/json-echo') {
        let body = '';

        // Збираємо дані з тіла запиту частинами
        req.on('data', chunk => {
            body += chunk.toString();
        });

        // Коли всі дані отримано
        req.on('end', () => {
            // Перевірка на пусте тіло (missing body)
            if (!body.trim()) {
                res.writeHead(400, { 'Content-Type': 'text/plain' });
                res.end('Bad Request'); // або порожню відповідь, залежно від тесту
                return;
            }

            try {
                // Спроба розпарсити JSON, щоб перевірити його валідність
                const parsedJson = JSON.parse(body);

                // Якщо все добре, повертаємо статус 200, заголовок application/json і той самий JSON
                res.writeHead(200, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify(parsedJson));
            } catch (error) {
                // Якщо JSON невалідний — повертаємо 400 з помилкою
                res.writeHead(400, { 'Content-Type': 'text/plain' });
                res.end('Invalid JSON');
            }
        });
    } else {
        // Якщо метод не POST або шлях не /json-echo
        res.writeHead(404, { 'Content-Type': 'text/plain' });
        res.end('Not Found');
    }
});

server.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});