interface Observer {
    udpate(display: string): void
}

interface Subject {
    addObserver(observer: Observer): void;
    removeObserver(observer: Observer): void;
    notifyObserver(display: string): void;
}

class YouTubeChannel implements Subject {
    private observers: Observer[] = [];

    addObserver(observer: Observer): void {
        this.observers.push(observer)
    }

    removeObserver(observer: Observer): void {
        this.observers = this.observers.filter(obs => obs !== observer)
    }

    addNewVideo(display: string) {
        this.notifyObserver(display);
    }

    notifyObserver(display: string): void {
        for(let observer of this.observers) {
            observer.udpate(display)
        }
    }
}

class Subcriber implements Observer {
    constructor(display: string) {}

    udpate(display: string): void {
        console.log("New video uploaded", display)
    }
}

// Usage 
const yt = new YouTubeChannel();

const s1 = new Subcriber("s1")
const s2 = new Subcriber("s2")

yt.addObserver(s1)
yt.addObserver(s2)


yt.addNewVideo("DESIGN PATTERNS")