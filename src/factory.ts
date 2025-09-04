interface Food {
    cook():void;
}

class Pizza implements Food {
    cook(): void {
        console.log("Cooking Pizza")
    }
}

class Chicken implements Food {
    cook(): void {
        console.log("Cooking Chicken")
    }
}

class FoodFactory {
    static getInstance(food: string): Food {
        switch (food) {
            case "pizza":
                return new Pizza()
            case "chicken":
                return new Chicken()
            default:
                throw new Error("Error occured")
        }
    }
}

// Usage

const chicken1 = FoodFactory.getInstance("chicken")
chicken1.cook()

