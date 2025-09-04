class Database {
    private static instance: Database

    private constructor() {
        console.log("Database connected")
    }

    static getInstance() {
        if(!Database.instance) {
            Database.instance = new Database()
        }
        return Database.instance
    }

    sql(query: string) {
        return console.log(`Executing ${query}`)
    }
}

// Usage

const db1 = Database.getInstance();
const db2 = Database.getInstance();

if(db1 == db2) {
    console.log("This is singleton pattern design.")
}

db1.sql("SELECT * from youtube;")