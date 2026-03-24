const fs = require('fs');
const path = require('path');

class EmailValidationQueue {
    constructor() {
        this.queueFile = path.join(process.cwd(), 'email-validation-queue.json');
    }

    addEmailValidation(data) {
        let queue = [];

        // Read existing queue if file exists
        if (fs.existsSync(this.queueFile)) {
            try {
                const fileContent = fs.readFileSync(this.queueFile, 'utf8');
                queue = JSON.parse(fileContent);
            } catch (error) {
                console.warn('Error reading email validation queue:', error.message);
            }
        }

        // Add new validation data
        queue.push({
            ...data,
            timestamp: new Date().toISOString()
        });

        // Write back to file
        fs.writeFileSync(this.queueFile, JSON.stringify(queue, null, 2));

        console.log(`Email validation queued for scenario: ${data.scenarioName}`);
    }

    getQueue() {
        if (fs.existsSync(this.queueFile)) {
            try {
                const fileContent = fs.readFileSync(this.queueFile, 'utf8');
                return JSON.parse(fileContent);
            } catch (error) {
                console.warn('Error reading email validation queue:', error.message);
                return [];
            }
        }
        return [];
    }

    clearQueue() {
        if (fs.existsSync(this.queueFile)) {
            fs.unlinkSync(this.queueFile);
        }
    }
}

module.exports = new EmailValidationQueue();
