
import { useState, useEffect } from "react";
import "./JavaCourse.css";

const lessons = [
  {
    title: "Introduction to Java",
    level: "Beginner",
    explanation: "Java is a popular object-oriented programming language used for desktop applications, Android development, enterprise software, and backend systems. Java code is compiled into bytecode and executed by the Java Virtual Machine (JVM).",
    code: `public class Main {
    public static void main(String[] args) {
        System.out.println("Welcome to CodeBuilders!");
    }
}`,
    exercise: "Write a Java program that prints your name and your goal as a developer.",
  },
  {
    title: "Variables and Data Types",
    level: "Beginner",
    explanation: "Variables store information in memory. Java is statically typed, so every variable has a declared type such as int, double, char, boolean, or String.",
    code: `int age = 21;
double price = 99.50;
char grade = 'A';
boolean active = true;
String name = "CodeBuilders";

System.out.println(name);`,
    exercise: "Create variables for your name, age, percentage, and whether you are learning Java.",
  },
  {
    title: "Input and Output",
    level: "Beginner",
    explanation: "System.out.println() displays output. The Scanner class can read user input from the keyboard.",
    code: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter your name: ");
        String name = sc.nextLine();
        System.out.println("Hello " + name);
        sc.close();
    }
}`,
    exercise: "Take two numbers from the user and print their sum.",
  },
  {
    title: "Operators",
    level: "Beginner",
    explanation: "Java supports arithmetic, comparison, logical, assignment, and increment/decrement operators.",
    code: `int a = 10;
int b = 3;

System.out.println(a + b);
System.out.println(a % b);
System.out.println(a > b);
System.out.println(a == b);`,
    exercise: "Write a program to calculate the remainder and quotient of two integers.",
  },
  {
    title: "Conditional Statements",
    level: "Beginner",
    explanation: "if, else if, and else allow programs to make decisions. switch is useful when selecting between several cases.",
    code: `int marks = 85;

if (marks >= 90) {
    System.out.println("Excellent");
} else if (marks >= 60) {
    System.out.println("Pass");
} else {
    System.out.println("Try Again");
}`,
    exercise: "Create a program that checks whether a number is positive, negative, or zero.",
  },
  {
    title: "Loops",
    level: "Beginner",
    explanation: "Loops repeat a block of code. Java supports for, while, and do-while loops.",
    code: `for (int i = 1; i <= 5; i++) {
    System.out.println(i);
}

int n = 1;
while (n <= 3) {
    System.out.println(n);
    n++;
}`,
    exercise: "Print the multiplication table of a number entered by the user.",
  },
  {
    title: "Methods",
    level: "Beginner",
    explanation: "Methods organize reusable logic. They can accept parameters and return values. Static methods can be called without creating an object.",
    code: `static int add(int a, int b) {
    return a + b;
}

public static void main(String[] args) {
    System.out.println(add(10, 20));
}`,
    exercise: "Create a method that returns the square of an integer.",
  },
  {
    title: "Arrays",
    level: "Beginner",
    explanation: "An array stores a fixed number of values of the same type. Array indices begin at zero.",
    code: `int[] numbers = {10, 20, 30, 40};

for (int i = 0; i < numbers.length; i++) {
    System.out.println(numbers[i]);
}`,
    exercise: "Find the largest number in an integer array.",
  },
  {
    title: "Strings",
    level: "Beginner",
    explanation: "String represents text in Java. Strings are immutable, meaning operations create new strings instead of changing the original object.",
    code: `String text = "CodeBuilders";

System.out.println(text.length());
System.out.println(text.toUpperCase());
System.out.println(text.substring(0, 4));`,
    exercise: "Write a program to reverse a string and check whether it is a palindrome.",
  },
  {
    title: "Object-Oriented Programming",
    level: "Intermediate",
    explanation: "OOP organizes software around objects that combine data and behavior. Its core ideas include encapsulation, inheritance, polymorphism, and abstraction.",
    code: `class Student {
    String name;

    void display() {
        System.out.println(name);
    }
}

public class Main {
    public static void main(String[] args) {
        Student s = new Student();
        s.name = "Alex";
        s.display();
    }
}`,
    exercise: "Create a Student class with name, roll number, and a method to display details.",
  },
  {
    title: "Constructors",
    level: "Intermediate",
    explanation: "A constructor initializes an object when it is created. Constructors have the same name as the class and do not declare a return type.",
    code: `class Student {
    String name;
    int age;

    Student(String name, int age) {
        this.name = name;
        this.age = age;
    }
}`,
    exercise: "Create a BankAccount class with a constructor that initializes the account holder and balance.",
  },
  {
    title: "Inheritance",
    level: "Intermediate",
    explanation: "Inheritance allows a class to extend another class and reuse its fields and methods. Java classes support single inheritance.",
    code: `class Animal {
    void sound() {
        System.out.println("Animal sound");
    }
}

class Dog extends Animal {
    void bark() {
        System.out.println("Bark");
    }
}`,
    exercise: "Create a Vehicle class and extend it with Car and Bike classes.",
  },
  {
    title: "Polymorphism",
    level: "Intermediate",
    explanation: "Polymorphism lets the same method name or parent reference represent different behaviors. Java supports method overloading and method overriding.",
    code: `class Animal {
    void sound() {
        System.out.println("Sound");
    }
}

class Dog extends Animal {
    @Override
    void sound() {
        System.out.println("Bark");
    }
}`,
    exercise: "Create a Shape class with an area method and override it in Circle and Rectangle.",
  },
  {
    title: "Encapsulation and Abstraction",
    level: "Intermediate",
    explanation: "Encapsulation protects internal state using access modifiers and controlled methods. Abstraction exposes essential behavior while hiding implementation details.",
    code: `class Account {
    private double balance;

    public double getBalance() {
        return balance;
    }

    public void deposit(double amount) {
        if (amount > 0) {
            balance += amount;
        }
    }
}`,
    exercise: "Create an Employee class with private salary and a method to update it safely.",
  },
  {
    title: "Interfaces",
    level: "Intermediate",
    explanation: "An interface defines a contract that implementing classes must follow. Interfaces help build flexible and loosely coupled applications.",
    code: `interface Payment {
    void pay(double amount);
}

class UpiPayment implements Payment {
    public void pay(double amount) {
        System.out.println("Paid: " + amount);
    }
}`,
    exercise: "Create a Notification interface implemented by EmailNotification and SmsNotification.",
  },
  {
    title: "Exception Handling",
    level: "Intermediate",
    explanation: "Exceptions represent errors or unusual conditions. try, catch, finally, throw, and throws help handle them safely.",
    code: `try {
    int result = 10 / 0;
} catch (ArithmeticException e) {
    System.out.println("Cannot divide by zero");
} finally {
    System.out.println("Finished");
}`,
    exercise: "Read two numbers and safely handle division by zero.",
  },
  {
    title: "Collections Framework",
    level: "Advanced",
    explanation: "Java Collections provide flexible data structures. ArrayList stores ordered elements, HashSet stores unique values, and HashMap stores key-value pairs.",
    code: `import java.util.*;

ArrayList<String> names = new ArrayList<>();
names.add("Alex");
names.add("Sam");

HashMap<String, Integer> scores = new HashMap<>();
scores.put("Alex", 90);

System.out.println(names);
System.out.println(scores.get("Alex"));`,
    exercise: "Store student names in an ArrayList and display them alphabetically.",
  },
  {
    title: "Generics",
    level: "Advanced",
    explanation: "Generics allow classes and methods to work with different data types while providing compile-time type safety.",
    code: `class Box<T> {
    private T value;

    void set(T value) {
        this.value = value;
    }

    T get() {
        return value;
    }
}

Box<Integer> box = new Box<>();
box.set(100);`,
    exercise: "Create a generic Pair class that stores two values of the same type.",
  },
  {
    title: "Multithreading",
    level: "Advanced",
    explanation: "Multithreading allows multiple tasks to make progress concurrently. Java provides Thread, Runnable, and ExecutorService for managing tasks.",
    code: `class Task implements Runnable {
    public void run() {
        System.out.println("Task is running");
    }
}

public class Main {
    public static void main(String[] args) {
        Thread t = new Thread(new Task());
        t.start();
    }
}`,
    exercise: "Create two threads that print different messages and observe their execution.",
  },
  {
    title: "Spring Boot Introduction",
    level: "Advanced",
    explanation: "Spring Boot simplifies Java backend development. It provides auto-configuration, dependency injection, and embedded servers for building REST APIs and web applications.",
    code: `import org.springframework.web.bind.annotation.*;

@RestController
public class HelloController {

    @GetMapping("/hello")
    public String hello() {
        return "Welcome to CodeBuilders!";
    }
}`,
    exercise: "Build a Spring Boot REST endpoint that returns a welcome message and then create an endpoint that accepts a user's name.",
  },
];

function JavaCourse() {
  const [active, setActive] = useState(0);
  const [completed, setCompleted] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("cb-java-progress")) || [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("cb-java-progress", JSON.stringify(completed));
  }, [completed]);

  const lesson = lessons[active];
  const isCompleted = completed.includes(active);
  const progress = Math.round((completed.length / lessons.length) * 100);

  function markComplete() {
    if (!isCompleted) {
      setCompleted([...completed, active]);
    }
  }

  return (
    <div className="java-course">
      <header className="java-header">
        <a href="/learn" className="back-link">← Learning Hub</a>
        <span className="section-label">CODEBUILDERS COURSE</span>
        <h1>Master <span>Java Programming</span></h1>
        <p>Learn Java from fundamentals to professional backend development.</p>
      </header>

      <div className="java-layout">
        <aside className="java-sidebar">
          <div className="progress-box">
            <h3>Your Progress</h3>
            <div className="progress-track">
              <div style={{ width: `${progress}%` }} />
            </div>
            <p>{completed.length} / {lessons.length} lessons completed ({progress}%)</p>
          </div>

          <div className="lesson-menu">
            {lessons.map((item, index) => (
              <button
                key={item.title}
                className={`lesson-link ${active === index ? "active" : ""}`}
                onClick={() => setActive(index)}
              >
                <span>{completed.includes(index) ? "✓" : String(index + 1).padStart(2, "0")}</span>
                {item.title}
              </button>
            ))}
          </div>
        </aside>

        <main className="lesson-content">
          <span className="section-label">{lesson.level.toUpperCase()} LESSON</span>
          <h2>{lesson.title}</h2>

          <div className="lesson-description">
            <h3>Learn the concept</h3>
            <p>{lesson.explanation}</p>
          </div>

          <div className="lesson-code">
            <div className="code-title">
              <span>Java Example</span>
              <span>JAVA</span>
            </div>
            <pre><code>{lesson.code}</code></pre>
          </div>

          <div className="exercise-box">
            <span className="section-label">PRACTICE EXERCISE</span>
            <h3>Challenge Yourself</h3>
            <p>{lesson.exercise}</p>
          </div>

          <div className="lesson-actions">
            <button
              className="lesson-button secondary"
              disabled={active === 0}
              onClick={() => setActive(active - 1)}
            >
              ← Previous
            </button>

            <button className="lesson-button complete" onClick={markComplete}>
              {isCompleted ? "✓ Completed" : "Mark Complete"}
            </button>

            <button
              className="lesson-button primary"
              disabled={active === lessons.length - 1}
              onClick={() => setActive(active + 1)}
            >
              Next Lesson →
            </button>
          </div>
        </main>
      </div>
    </div>
  );
}

export default JavaCourse;
