const exams = [
  {
    id: "java-basic",
    skill: "Java",
    skillKey: "java",
    level: "Basic",
    title: "Java Basic",
    description: "Test your fundamental knowledge of Java syntax and core concepts.",
    questions: [
      {
        q: "What does JVM stand for?",
        options: ["Java Virtual Machine", "Java Variable Method", "Joint Version Manager", "Java Visual Module"],
        answer: 0,
      },
      {
        q: "Which keyword is used to define a class in Java?",
        options: ["class", "object", "define", "struct"],
        answer: 0,
      },
      {
        q: "What is the default value of an int instance variable?",
        options: ["0", "null", "1", "Undefined"],
        answer: 0,
      },
      {
        q: "Which loop executes at least one time before checking its condition?",
        options: ["for loop", "while loop", "do-while loop", "enhanced for loop"],
        answer: 2,
      },
      {
        q: "Which method is the entry point of a standalone Java application?",
        options: ["start()", "public static void main(String[] args)", "run()", "init()"],
        answer: 1,
      },
      {
        q: "Which collection type does NOT allow duplicate values?",
        options: ["List", "Map", "Set", "ArrayList"],
        answer: 2,
      },
      {
        q: "Which operator is used to compare primitive values in Java?",
        options: ["=", "==", ".equals()", "==="],
        answer: 1,
      },
      {
        q: "In which package is ArrayList located?",
        options: ["java.io", "java.util", "java.lang", "java.net"],
        answer: 1,
      },
      {
        q: "Which access modifier restricts visibility to the same class only?",
        options: ["public", "protected", "default", "private"],
        answer: 3,
      },
      {
        q: "Which command compiles a Java source file named Main.java?",
        options: ["java Main.java", "javac Main.java", "compile Main.java", "jre Main.java"],
        answer: 1,
      },
    ],
  },
  {
    id: "java-intermediate",
    skill: "Java",
    skillKey: "java",
    level: "Intermediate",
    title: "Java Intermediate",
    description: "Challenge yourself with object-oriented and collection-based questions.",
    questions: [
      {
        q: "Which statement about method overriding is correct?",
        options: [
          "It happens in the same class with different parameters",
          "It requires the same method signature in a subclass",
          "It can only be done with static methods",
          "It is not related to inheritance",
        ],
        answer: 1,
      },
      {
        q: "What was introduced in interfaces in Java 8?",
        options: ["Constructors", "Default and static methods", "Private classes", "Protected fields"],
        answer: 1,
      },
      {
        q: "How many null keys are allowed in a standard HashMap?",
        options: ["0", "1", "2", "Unlimited"],
        answer: 1,
      },
      {
        q: "How must checked exceptions be handled?",
        options: [
          "They can always be ignored",
          "They must be either caught or declared",
          "They are handled automatically by JVM",
          "They only occur in runtime",
        ],
        answer: 1,
      },
      {
        q: "What does declaring a class as final mean?",
        options: [
          "Its objects cannot be created",
          "Its methods are all abstract",
          "It cannot be inherited",
          "It cannot contain fields",
        ],
        answer: 2,
      },
      {
        q: "What is true about List<? extends Number>?",
        options: [
          "You can safely add Integer values",
          "You can safely add Double values",
          "You can read Number values but cannot add specific subtypes",
          "It behaves exactly like List<Object>",
        ],
        answer: 2,
      },
      {
        q: "Which interface defines natural ordering of objects?",
        options: ["Comparator", "Comparable", "Serializable", "Cloneable"],
        answer: 1,
      },
      {
        q: "What is true about Java Stream operations?",
        options: [
          "They modify the original data source directly",
          "They always run in parallel",
          "They create a pipeline and typically produce new results",
          "They work only on List",
        ],
        answer: 2,
      },
      {
        q: "A synchronized instance method locks on:",
        options: ["The class object", "The current object instance", "All objects of that class", "The method code block only"],
        answer: 1,
      },
      {
        q: "Which Optional factory can accept a null value?",
        options: ["Optional.of()", "Optional.ofNonNull()", "Optional.ofNullable()", "Optional.valueOf()"],
        answer: 2,
      },
    ],
  },
  {
    id: "java-advanced",
    skill: "Java",
    skillKey: "java",
    level: "Advanced",
    title: "Java Advanced",
    description: "Test advanced Java skills like Streams, Concurrency, and Spring Boot.",
    questions: [
      {
        q: "What is a primary benefit of ExecutorService?",
        options: [
          "It compiles Java code faster",
          "It simplifies thread pool management",
          "It replaces the JVM",
          "It prevents all race conditions automatically",
        ],
        answer: 1,
      },
      {
        q: "What does CompletableFuture.supplyAsync() do?",
        options: [
          "Runs a Supplier asynchronously and returns a future result",
          "Runs only on the main thread",
          "Executes code synchronously",
          "Can only return void",
        ],
        answer: 0,
      },
      {
        q: "What does volatile guarantee for a field?",
        options: [
          "Atomic increment operations",
          "Thread-safe compound actions",
          "Visibility of latest writes across threads",
          "Immutable object state",
        ],
        answer: 2,
      },
      {
        q: "Which statement about parallelStream() is accurate?",
        options: [
          "It is always faster than stream()",
          "It can improve performance depending on workload and environment",
          "It works only on arrays",
          "It avoids thread usage",
        ],
        answer: 1,
      },
      {
        q: "In JVM garbage collection, what happens to unreachable objects?",
        options: ["They are serialized to disk", "They become final classes", "They are candidates for garbage collection", "They move to stack memory"],
        answer: 2,
      },
      {
        q: "Why are immutable objects often considered thread-safe?",
        options: [
          "Their state cannot change after construction",
          "They always run in synchronized blocks",
          "They use volatile on all fields",
          "They are stored only in CPU cache",
        ],
        answer: 0,
      },
      {
        q: "By default, Spring @Transactional rolls back on:",
        options: ["All checked exceptions only", "RuntimeException and Error", "Only SQLException", "No exceptions"],
        answer: 1,
      },
      {
        q: "What does @SpringBootApplication combine?",
        options: [
          "@Controller, @Service, @Repository",
          "@Configuration, @EnableAutoConfiguration, @ComponentScan",
          "@Bean, @Scope, @Value",
          "@RestController, @RequestMapping, @Autowired",
        ],
        answer: 1,
      },
      {
        q: "In WeakHashMap, a key can be removed when:",
        options: [
          "Its value is null",
          "No strong references to the key remain",
          "The map is iterated",
          "Its hash code changes",
        ],
        answer: 1,
      },
      {
        q: "What is the main purpose of Java records?",
        options: [
          "To replace all classes in Java",
          "To model immutable data carriers with less boilerplate",
          "To enable multiple inheritance",
          "To bypass encapsulation",
        ],
        answer: 1,
      },
    ],
  },
  {
    id: "python-basic",
    skill: "Python",
    skillKey: "python",
    level: "Basic",
    title: "Python Basic",
    description: "Start your Python journey with variables, loops, and conditions.",
    questions: [
      {
        q: "Which function prints output to the console in Python 3?",
        options: ["echo()", "print()", "console.log()", "printf()"],
        answer: 1,
      },
      {
        q: "Which data type is mutable?",
        options: ["tuple", "str", "list", "int"],
        answer: 2,
      },
      {
        q: "What values are produced by range(3)?",
        options: ["1, 2, 3", "0, 1, 2", "0, 1, 2, 3", "3, 2, 1"],
        answer: 1,
      },
      {
        q: "How do you write a single-line comment in Python?",
        options: ["// comment", "# comment", "/* comment */", "-- comment"],
        answer: 1,
      },
      {
        q: "Which operator checks equality of two values?",
        options: ["=", "==", "!=", "is"],
        answer: 1,
      },
      {
        q: "Which structure stores key-value pairs?",
        options: ["list", "set", "tuple", "dict"],
        answer: 3,
      },
      {
        q: "Which keyword defines a function?",
        options: ["func", "method", "def", "lambda"],
        answer: 2,
      },
      {
        q: "What is the result of len([1, 2, 3])?",
        options: ["2", "3", "4", "Error"],
        answer: 1,
      },
      {
        q: "What is bool(\"\") in Python?",
        options: ["True", "False", "None", "Error"],
        answer: 1,
      },
      {
        q: "What does if __name__ == \"__main__\": typically indicate?",
        options: [
          "A class constructor",
          "Code that should run when the file is executed directly",
          "A syntax for importing modules",
          "A loop guard",
        ],
        answer: 1,
      },
    ],
  },
  {
    id: "python-intermediate",
    skill: "Python",
    skillKey: "python",
    level: "Intermediate",
    title: "Python Intermediate",
    description: "Explore data structures, functions, and modules in Python.",
    questions: [
      {
        q: "Which syntax creates a list comprehension?",
        options: ["[x for x in nums]", "{x in nums}", "(x => nums)", "list(x in nums)"],
        answer: 0,
      },
      {
        q: "What is true about tuples?",
        options: [
          "They are always sorted",
          "They are immutable sequences",
          "They can only store numbers",
          "They are faster than dictionaries for key lookup",
        ],
        answer: 1,
      },
      {
        q: "What does *args capture in a function definition?",
        options: ["Keyword arguments as dict", "Extra positional arguments as tuple", "Only one string argument", "Default values"],
        answer: 1,
      },
      {
        q: "What does dict.get(\"missing\") return by default when key is absent?",
        options: ["0", "False", "None", "Raises KeyError"],
        answer: 2,
      },
      {
        q: "What is a key characteristic of a set in Python?",
        options: ["Preserves insertion index with duplicates", "Stores only unique elements", "Allows only strings", "Supports key-value pairs"],
        answer: 1,
      },
      {
        q: "Why is the with statement commonly used?",
        options: [
          "To define recursion",
          "To create asynchronous loops",
          "To manage resources using context managers",
          "To speed up integer math",
        ],
        answer: 2,
      },
      {
        q: "Which module provides randint()?",
        options: ["math", "random", "statistics", "itertools"],
        answer: 1,
      },
      {
        q: "What does enumerate(iterable) provide?",
        options: [
          "Only values from iterable",
          "Index and value pairs",
          "Unique values only",
          "Sorted keys",
        ],
        answer: 1,
      },
      {
        q: "What is true about a shallow copy?",
        options: [
          "Nested mutable objects are still shared",
          "Everything is deeply cloned recursively",
          "It cannot be created for lists",
          "It always uses pickle",
        ],
        answer: 0,
      },
      {
        q: "A lambda function in Python is:",
        options: [
          "A named multi-line function",
          "An anonymous function with a single expression",
          "Only for class methods",
          "A replacement for loops",
        ],
        answer: 1,
      },
    ],
  },
  {
    id: "python-advanced",
    skill: "Python",
    skillKey: "python",
    level: "Advanced",
    title: "Python Advanced",
    description: "Master advanced Python topics including OOP, decorators, and async.",
    questions: [
      {
        q: "What is the primary purpose of a decorator?",
        options: [
          "To compile Python to C",
          "To modify or extend function/class behavior",
          "To declare global variables",
          "To replace imports",
        ],
        answer: 1,
      },
      {
        q: "Which keyword is used in a generator function to produce values lazily?",
        options: ["return", "yield", "await", "pass"],
        answer: 1,
      },
      {
        q: "What does the Global Interpreter Lock (GIL) affect in CPython?",
        options: [
          "Only file I/O",
          "Only database operations",
          "Execution of Python bytecode by multiple threads",
          "Import statements only",
        ],
        answer: 2,
      },
      {
        q: "When is asyncio typically most beneficial?",
        options: ["CPU-bound math-heavy loops", "I/O-bound concurrent tasks", "Static type checking", "Memory defragmentation"],
        answer: 1,
      },
      {
        q: "What does @property allow?",
        options: [
          "Calling private methods from outside",
          "Accessing a method like an attribute",
          "Creating class-level constants only",
          "Automatic multithreading",
        ],
        answer: 1,
      },
      {
        q: "What is a metaclass in Python?",
        options: [
          "A class that defines how classes are created",
          "A module import alias",
          "A type of decorator for variables",
          "A runtime profiler",
        ],
        answer: 0,
      },
      {
        q: "The contextlib.contextmanager decorator is used to:",
        options: [
          "Create a context manager from a generator function",
          "Replace try/except syntax",
          "Force garbage collection",
          "Disable exceptions globally",
        ],
        answer: 0,
      },
      {
        q: "Why can multiprocessing improve CPU-bound Python workloads?",
        options: [
          "It removes all memory usage",
          "It runs tasks in separate processes, bypassing GIL constraints",
          "It only uses one core but faster",
          "It compiles code automatically",
        ],
        answer: 1,
      },
      {
        q: "functools.lru_cache is primarily used for:",
        options: ["Debug printing", "Memoization of function results", "Thread synchronization", "Dependency injection"],
        answer: 1,
      },
      {
        q: "What benefit does @dataclass provide?",
        options: [
          "Automatic generation of methods like __init__ and __repr__",
          "Guaranteed immutability only",
          "Automatic database migrations",
          "Native C extension compilation",
        ],
        answer: 0,
      },
    ],
  },
  {
    id: "cpp-basic",
    skill: "C++",
    skillKey: "cpp",
    level: "Basic",
    title: "C++ Basic",
    description: "Learn the basics of C++ syntax, variables, and control structures.",
    questions: [
      {
        q: "Which header is commonly used for std::cout?",
        options: ["<stdio.h>", "<iostream>", "<ostreams>", "<print>"],
        answer: 1,
      },
      {
        q: "What is the standard return type of main() in C++?",
        options: ["void", "int", "main", "string"],
        answer: 1,
      },
      {
        q: "What does the scope resolution operator look like?",
        options: [".", "->", "::", "%%"],
        answer: 2,
      },
      {
        q: "Which STL container is a dynamic array?",
        options: ["std::map", "std::queue", "std::vector", "std::set"],
        answer: 2,
      },
      {
        q: "Which statement is a valid C++ for loop pattern?",
        options: ["for i = 0 to 10", "for (int i = 0; i < 10; ++i)", "for {i < 10}", "loop(i=0; i<10)"],
        answer: 1,
      },
      {
        q: "Which type stores boolean values?",
        options: ["boolean", "bit", "bool", "logic"],
        answer: 2,
      },
      {
        q: "What is the default access specifier in a class?",
        options: ["public", "private", "protected", "internal"],
        answer: 1,
      },
      {
        q: "How do you declare a reference to int x?",
        options: ["int* ref = x;", "int ref = &x;", "int& ref = x;", "reference<int> ref = x;"],
        answer: 2,
      },
      {
        q: "Which token starts a single-line comment in C++?",
        options: ["#", "--", "//", "/*"],
        answer: 2,
      },
      {
        q: "What does nullptr represent?",
        options: ["A zero-length array", "A null pointer literal", "A deleted object", "An uninitialized reference"],
        answer: 1,
      },
    ],
  },
  {
    id: "cpp-intermediate",
    skill: "C++",
    skillKey: "cpp",
    level: "Intermediate",
    title: "C++ Intermediate",
    description: "Improve your understanding of classes, pointers, and templates.",
    questions: [
      {
        q: "Which statement about references is true?",
        options: [
          "A reference can be null by default",
          "A reference can be reseated to another object later",
          "A reference must be bound on initialization",
          "A reference requires manual delete",
        ],
        answer: 2,
      },
      {
        q: "Why is pass-by-const-reference commonly used?",
        options: [
          "To force a deep copy",
          "To avoid copying while preventing modification",
          "To allocate on heap",
          "To convert types automatically",
        ],
        answer: 1,
      },
      {
        q: "What is enabled by declaring a function virtual?",
        options: ["Function inlining only", "Compile-time polymorphism", "Runtime polymorphism", "Constant evaluation"],
        answer: 2,
      },
      {
        q: "RAII stands for a design where:",
        options: [
          "Resources are manually released in every function",
          "Resource lifetime is tied to object lifetime",
          "Memory is always global",
          "Only pointers can manage resources",
        ],
        answer: 1,
      },
      {
        q: "What is std::move primarily used for?",
        options: ["Copying objects", "Enabling move semantics", "Deleting objects", "Creating references"],
        answer: 1,
      },
      {
        q: "What is the key purpose of templates?",
        options: ["Runtime reflection", "Generic programming", "Dynamic linking", "Garbage collection"],
        answer: 1,
      },
      {
        q: "Heap allocation in C++ is typically done with:",
        options: ["malloc only", "new (or allocator-aware containers)", "stack keyword", "ref keyword"],
        answer: 1,
      },
      {
        q: "What ownership model does std::unique_ptr provide?",
        options: ["Shared ownership", "No ownership", "Exclusive ownership", "Reference counting"],
        answer: 2,
      },
      {
        q: "What can happen when std::vector grows beyond capacity?",
        options: [
          "Nothing changes for existing iterators",
          "It may reallocate and invalidate iterators/references",
          "All values are set to zero",
          "It throws by definition",
        ],
        answer: 1,
      },
      {
        q: "Function overloading in C++ means:",
        options: [
          "Same function name with different parameter lists",
          "Same function body in different files",
          "Replacing operators only",
          "Compiling with multiple threads",
        ],
        answer: 0,
      },
    ],
  },
  {
    id: "cpp-advanced",
    skill: "C++",
    skillKey: "cpp",
    level: "Advanced",
    title: "C++ Advanced",
    description: "Dive into memory management, STL, and advanced object-oriented design.",
    questions: [
      {
        q: "The Rule of Five suggests implementing which when managing resources?",
        options: [
          "Only destructor",
          "Destructor, copy/move constructor, copy/move assignment",
          "Five global functions",
          "Only move constructor",
        ],
        answer: 1,
      },
      {
        q: "What does constexpr indicate?",
        options: [
          "Variable is always mutable",
          "Expression/function can be evaluated at compile time when possible",
          "Code will run in parallel",
          "Function cannot return values",
        ],
        answer: 1,
      },
      {
        q: "What is std::atomic used for?",
        options: [
          "Automatic memory deallocation",
          "Compile-time metaprogramming",
          "Thread-safe atomic operations",
          "Serialization only",
        ],
        answer: 2,
      },
      {
        q: "Before a std::thread object is destroyed, it must be:",
        options: ["Copied", "Joined or detached", "Moved to heap", "Marked constexpr"],
        answer: 1,
      },
      {
        q: "What is std::variant?",
        options: ["A raw union replacement with type safety", "A dynamic array", "A threading primitive", "A smart pointer type"],
        answer: 0,
      },
      {
        q: "Perfect forwarding commonly uses:",
        options: ["static_cast only", "reinterpret_cast only", "T&& with std::forward<T>()", "memcpy"],
        answer: 2,
      },
      {
        q: "What does SFINAE stand for?",
        options: [
          "Static Function Is Not An Expression",
          "Substitution Failure Is Not An Error",
          "Single File Interface And Execution",
          "Safe Forwarding In Native Environments",
        ],
        answer: 1,
      },
      {
        q: "What is a practical effect of noexcept?",
        options: [
          "Forces dynamic allocation",
          "Indicates a function is not expected to throw, enabling optimizations",
          "Prevents inlining",
          "Disables templates",
        ],
        answer: 1,
      },
      {
        q: "How can cyclic ownership with std::shared_ptr often be resolved?",
        options: ["Using raw pointers everywhere", "Using std::weak_ptr for non-owning links", "Calling delete manually", "Disabling constructors"],
        answer: 1,
      },
      {
        q: "What is the default memory order for std::atomic operations?",
        options: ["memory_order_relaxed", "memory_order_seq_cst", "memory_order_release", "memory_order_acquire"],
        answer: 1,
      },
    ],
  },
];

const dom = {
  pageTitle: document.getElementById("page-title"),
  views: {
    list: document.getElementById("exam-list-view"),
    exam: document.getElementById("exam-view"),
    result: document.getElementById("result-view"),
    review: document.getElementById("review-view"),
  },
  filterButtons: document.querySelectorAll(".filter-btn"),
  examGrid: document.getElementById("exam-grid"),
  questionCounter: document.getElementById("question-counter"),
  questionProgress: document.getElementById("question-progress"),
  progressBar: document.getElementById("progress-bar"),
  questionText: document.getElementById("question-text"),
  questionOptions: document.getElementById("question-options"),
  prevBtn: document.getElementById("prev-btn"),
  nextBtn: document.getElementById("next-btn"),
  scoreText: document.getElementById("score-text"),
  percentText: document.getElementById("percent-text"),
  reviewBtn: document.getElementById("review-btn"),
  backBtn: document.getElementById("back-btn"),
  reviewTitle: document.getElementById("review-title"),
  reviewSummary: document.getElementById("review-summary"),
  reviewList: document.getElementById("review-list"),
  retakeBtn: document.getElementById("retake-btn"),
  reviewBackBtn: document.getElementById("review-back-btn"),
};

let activeFilter = "all";
let activeExam = null;
let activeQuestionIndex = 0;
let selectedAnswers = [];
let latestScore = 0;

function setView(viewName) {
  Object.values(dom.views).forEach((view) => view.classList.remove("active"));
  dom.views[viewName].classList.add("active");
}

function setHeaderTitle(title) {
  dom.pageTitle.textContent = title;
}

function getFilteredExams() {
  if (activeFilter === "all") {
    return exams;
  }
  return exams.filter((exam) => exam.skillKey === activeFilter);
}

function renderExamCards() {
  const filteredExams = getFilteredExams();
  dom.examGrid.innerHTML = filteredExams
    .map(
      (exam) => `
      <article class="exam-tile">
        <div>
          <h3>${exam.title}</h3>
          <p>${exam.description}</p>
        </div>
        <div class="tile-actions">
          <button class="take-exam-btn" data-exam-id="${exam.id}">Take Exam</button>
        </div>
      </article>
    `
    )
    .join("");

  dom.examGrid.querySelectorAll(".take-exam-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const examId = btn.dataset.examId;
      startExam(examId);
    });
  });
}

function updateFilterButtons() {
  dom.filterButtons.forEach((btn) => {
    const isActive = btn.dataset.filter === activeFilter;
    btn.classList.toggle("active", isActive);
  });
}

function startExam(examId) {
  const found = exams.find((exam) => exam.id === examId);
  if (!found) {
    return;
  }

  activeExam = found;
  activeQuestionIndex = 0;
  selectedAnswers = new Array(activeExam.questions.length).fill(null);
  latestScore = 0;

  setHeaderTitle(`${activeExam.skill} ${activeExam.level} Exam`);
  setView("exam");
  renderActiveQuestion();
}

function renderActiveQuestion() {
  if (!activeExam) {
    return;
  }

  const totalQuestions = activeExam.questions.length;
  const currentQuestion = activeExam.questions[activeQuestionIndex];
  const questionNumber = activeQuestionIndex + 1;
  const completion = Math.round((questionNumber / totalQuestions) * 100);

  dom.questionCounter.textContent = `Question ${questionNumber} / ${totalQuestions}`;
  dom.questionProgress.textContent = `${completion}%`;
  dom.progressBar.style.width = `${completion}%`;
  dom.questionText.textContent = currentQuestion.q;

  dom.questionOptions.innerHTML = currentQuestion.options
    .map((option, idx) => {
      const selected = selectedAnswers[activeQuestionIndex] === idx ? "selected" : "";
      return `<button class="option-btn ${selected}" data-option-index="${idx}">${option}</button>`;
    })
    .join("");

  dom.questionOptions.querySelectorAll(".option-btn").forEach((button) => {
    button.addEventListener("click", () => {
      const picked = Number(button.dataset.optionIndex);
      selectedAnswers[activeQuestionIndex] = picked;
      renderActiveQuestion();
    });
  });

  dom.prevBtn.disabled = activeQuestionIndex === 0;
  dom.nextBtn.disabled = selectedAnswers[activeQuestionIndex] === null;
  dom.nextBtn.textContent = activeQuestionIndex === totalQuestions - 1 ? "Submit" : "Next";
}

function moveToPreviousQuestion() {
  if (!activeExam || activeQuestionIndex === 0) {
    return;
  }
  activeQuestionIndex -= 1;
  renderActiveQuestion();
}

function moveToNextQuestion() {
  if (!activeExam || selectedAnswers[activeQuestionIndex] === null) {
    return;
  }

  if (activeQuestionIndex === activeExam.questions.length - 1) {
    finishExam();
    return;
  }

  activeQuestionIndex += 1;
  renderActiveQuestion();
}

function calculateScore() {
  if (!activeExam) {
    return 0;
  }

  return activeExam.questions.reduce((score, question, idx) => {
    if (selectedAnswers[idx] === question.answer) {
      return score + 1;
    }
    return score;
  }, 0);
}

function finishExam() {
  if (!activeExam) {
    return;
  }

  const totalQuestions = activeExam.questions.length;
  latestScore = calculateScore();
  const percentage = Math.round((latestScore / totalQuestions) * 100);

  setHeaderTitle(`${activeExam.skill} ${activeExam.level} Exam`);
  dom.scoreText.textContent = `Your Score: ${latestScore} / ${totalQuestions}`;
  dom.percentText.textContent = `Percentage: ${percentage}%`;

  setView("result");
}

function renderReview() {
  if (!activeExam) {
    return;
  }

  const totalQuestions = activeExam.questions.length;
  const percentage = Math.round((latestScore / totalQuestions) * 100);

  setHeaderTitle(`${activeExam.skill} ${activeExam.level} Review`);
  dom.reviewTitle.textContent = `${activeExam.skill} ${activeExam.level} Exam Review`;
  dom.reviewSummary.textContent = `Score: ${latestScore}/${totalQuestions} (${percentage}%)`;

  dom.reviewList.innerHTML = activeExam.questions
    .map((question, idx) => {
      const selected = selectedAnswers[idx];
      const isCorrect = selected === question.answer;
      const selectedText = selected === null ? "Not answered" : question.options[selected];
      const selectedClass = isCorrect ? "good" : "bad";

      return `
        <article class="review-item ${isCorrect ? "correct" : "incorrect"}">
          <p class="review-question">${idx + 1}. ${question.q}</p>
          <p class="review-line">Selected: <span class="${selectedClass}">${selectedText}</span></p>
          <p class="review-line">Correct: <span class="good">${question.options[question.answer]}</span></p>
        </article>
      `;
    })
    .join("");

  setView("review");
}

function resetToExamList() {
  setHeaderTitle("Tech Skill Exams");
  setView("list");
  renderExamCards();
}

function retakeCurrentExam() {
  if (!activeExam) {
    return;
  }
  startExam(activeExam.id);
}

function bindEvents() {
  dom.filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      activeFilter = button.dataset.filter;
      updateFilterButtons();
      renderExamCards();
    });
  });

  dom.prevBtn.addEventListener("click", moveToPreviousQuestion);
  dom.nextBtn.addEventListener("click", moveToNextQuestion);
  dom.reviewBtn.addEventListener("click", renderReview);
  dom.backBtn.addEventListener("click", resetToExamList);
  dom.reviewBackBtn.addEventListener("click", resetToExamList);
  dom.retakeBtn.addEventListener("click", retakeCurrentExam);
}

function runSanityChecks() {
  exams.forEach((exam) => {
    if (exam.questions.length !== 10) {
      throw new Error(`${exam.id} must contain exactly 10 questions.`);
    }

    exam.questions.forEach((question, idx) => {
      if (!Array.isArray(question.options) || question.options.length !== 4) {
        throw new Error(`${exam.id} question ${idx + 1} must contain exactly 4 options.`);
      }
      if (question.answer < 0 || question.answer > 3) {
        throw new Error(`${exam.id} question ${idx + 1} has invalid answer index.`);
      }
    });
  });
}

function init() {
  runSanityChecks();
  bindEvents();
  updateFilterButtons();
  renderExamCards();
}

init();
