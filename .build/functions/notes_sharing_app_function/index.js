'use strict';

const catalyst = require('zcatalyst-sdk-node');

/**
 * @param {import("http").IncomingMessage} req
 * @param {import("http").ServerResponse} res
 */
module.exports = async (req, res) => {

    const app = catalyst.initialize(req);
    const datastore = app.datastore();
    const table = datastore.table("Notes");

    res.setHeader("Content-Type", "application/json");

    try {

        // =======================
        // GET ALL NOTES
        // =======================
        if (req.method === "GET" && req.url === "/notes") {

            const rows = await table.getAllRows();

            res.writeHead(200);

            return res.end(JSON.stringify(rows));

        }

        // =======================
        // ADD NOTE
        // =======================
        if (req.method === "POST" && req.url === "/notes") {

            let body = "";

            req.on("data", chunk => {
                body += chunk;
            });

            req.on("end", async () => {

                try {

                    const data = JSON.parse(body);

                    const row = await table.insertRow({
                        title: data.title,
                        subject: data.subject,
                        department: data.department,
                        semester: Number(data.semester),
                        description: data.description,
                        file_url: data.file_url
                    });

                    res.writeHead(201);

                    res.end(JSON.stringify({
                        success: true,
                        row
                    }));

                } catch (err) {

                    res.writeHead(500);

                    res.end(JSON.stringify({
                        success: false,
                        error: err.message
                    }));

                }

            });

            return;

        }

        // =======================
        // DELETE NOTE
        // =======================
        if (req.method === "DELETE" && req.url.startsWith("/notes/")) {

            const rowId = req.url.split("/")[2];

            await table.deleteRow(rowId);

            res.writeHead(200);

            return res.end(JSON.stringify({
                success: true
            }));

        }

        res.writeHead(404);

        res.end(JSON.stringify({
            message: "Route not found"
        }));

    }

    catch (err) {

        console.error(err);

        res.writeHead(500);

        res.end(JSON.stringify({
            error: err.message
        }));

    }

};