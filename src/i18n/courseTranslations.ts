import { Course } from "@/types/course";
import { Language } from "./translations";

export interface LocalizedCourseContent {
  title: string;
  subtitle: string;
  description: string;
  durationLabel: string;
  updatedLabel: string;
  instructorRole: string;
  prerequisites: string[];
  learningOutcomes: string[];
  syllabus: {
    title: string;
    duration: string;
    summary: string;
  }[];
}

export const COURSE_TRANSLATIONS: Record<
  Exclude<Language, "en">,
  Record<string, LocalizedCourseContent>
> = {
  km: {
    "py-core-foundations": {
      title: "មូលដ្ឋានគ្រឹះ Python 3",
      subtitle: "ស្វែងយល់ពីវាក្យសម្ព័ន្ធ Python លំហូរត្រួតពិនិត្យ អនុគមន៍ និងការដោះស្រាយបញ្ហា។",
      description:
        "ចាប់ផ្តើមពីសូន្យ និងកសាងជំនាញ Python 3 ទំនើប។ អ្នកនឹងអនុវត្តការសរសេរស្គ្រីបច្បាស់លាស់ ធ្វើការជាមួយ lists និង dictionaries គ្រប់គ្រងកំហុស និងរៀបចំអនុគមន៍ដែលប្រើឡើងវិញបាន។",
      durationLabel: "18 ម៉ោង",
      updatedLabel: "ធ្វើបច្ចុប្បន្នភាព វិច្ឆិកា 2026",
      instructorRole: "វិស្វករកម្មវិធីសិក្សាជាន់ខ្ពស់",
      prerequisites: ["មិនតម្រូវឱ្យមានបទពិសោធន៍សរសេរកូដជាមុនទេ"],
      learningOutcomes: [
        "សរសេរកម្មវិធី Python 3 ដោយប្រើអថេរ រង្វិលជុំ និងលក្ខខណ្ឌ",
        "រៀបចំទិន្នន័យស្មុគស្មាញជាមួយ lists, tuples, sets និង dictionaries",
        "បង្កើតអនុគមន៍ម៉ូឌុល និងគ្រប់គ្រងករណីលើកលែងបានល្អ",
        "អាន និងសរសេរឯកសារដោយប្រើ context managers និងម៉ូឌុលស្តង់ដារ",
      ],
      syllabus: [
        {
          title: "ការចាប់ផ្តើមជាមួយវាក្យសម្ព័ន្ធ Python",
          duration: "3 ម៉ោង",
          summary: "អថេរ ប្រភេទទិន្នន័យមូលដ្ឋាន ការរៀបចំអក្សរ និង Console I/O។",
        },
        {
          title: "លំហូរត្រួតពិនិត្យ និងការធ្វើដដែលៗ",
          duration: "4.5 ម៉ោង",
          summary: "តក្កវិជ្ជាបំបែក កន្សោមប៊ូលីន រង្វិលជុំ for/while និង comprehensions។",
        },
        {
          title: "អនុគមន៍ វិសាលភាព និងម៉ូឌុល",
          duration: "5 ម៉ោង",
          summary: "ប៉ារ៉ាម៉ែត្រ តម្លៃត្រឡប់ អនុគមន៍ lambda និងការនាំចូលកញ្ចប់។",
        },
        {
          title: "Dictionaries ឯកសារ និងគម្រោងខ្នាតតូច",
          duration: "5.5 ម៉ោង",
          summary: "ការស្វែងរកតាមរចនាសម្ព័ន្ធ ការបម្លែង CSV/JSON និងគម្រោង CLI។",
        },
      ],
    },
    "py-data-analysis-path": {
      title: "វិភាគទិន្នន័យជាមួយ Python",
      subtitle: "ផ្លាស់ប្តូរពីសៀវភៅបញ្ជីទៅការវិភាគជាមួយ pandas, NumPy និង Matplotlib។",
      description:
        "រចនាឡើងសម្រាប់អ្នកវិភាគទិន្នន័យ ផ្លូវជំនាញនេះបង្រៀនពីការសម្អាតទិន្នន័យ ការសង្ខេបស្ថិតិ ការភ្ជាប់តារាង និងការបង្ហាញក្រាហ្វិកដ៏ច្បាស់លាស់។",
      durationLabel: "28 ម៉ោង",
      updatedLabel: "ធ្វើបច្ចុប្បន្នភាព ធ្នូ 2026",
      instructorRole: "អ្នកវិទ្យាសាស្ត្រទិន្នន័យជាន់ខ្ពស់",
      prerequisites: ["ចេះប្រើប្រាស់តារាង ឬសៀវភៅបញ្ជីជាមូលដ្ឋាន"],
      learningOutcomes: [
        "សម្អាត និងបូកសរុបទិន្នន័យធំៗជាមួយ pandas DataFrames",
        "គណនាទិន្នន័យលេខលឿនជាមួយ NumPy arrays",
        "រចនាក្រាហ្វិកវិភាគច្បាស់លាស់ជាមួយ Matplotlib និង Seaborn",
        "ធ្វើតេស្តសម្មតិកម្ម A/B ជាមួយឧបករណ៍ស្ថិតិ SciPy",
      ],
      syllabus: [
        {
          title: "មូលដ្ឋាន Python សម្រាប់អ្នកវិភាគ",
          duration: "5 ម៉ោង",
          summary: "រចនាសម្ព័ន្ធ Python សម្រាប់ការគ្រប់គ្រងទិន្នន័យតារាង។",
        },
        {
          title: "ការគណនាលេខជាមួយ NumPy",
          duration: "6 ម៉ោង",
          summary: "Arrays, broadcasting, boolean masks និងស្ថិតិសង្ខេប។",
        },
        {
          title: "ការរៀបចំទិន្នន័យជាមួយ pandas",
          duration: "9 ម៉ោង",
          summary: "ការត្រងទិន្នន័យ groupby ការបញ្ចូលតារាង និងការដោះស្រាយទិន្នន័យបាត់។",
        },
        {
          title: "ការបង្ហាញទិន្នន័យ និងការធ្វើតេស្តសម្មតិកម្ម",
          duration: "8 ម៉ោង",
          summary: "ក្រាហ្វិកច្រើនផ្ទាំង របាយ និងចន្លោះទំនុកចិត្ត។",
        },
      ],
    },
    "py-fastapi-web-services": {
      title: "បង្កើត Web APIs ជាមួយ Python & FastAPI",
      subtitle: "រចនា REST APIs ដែលមានល្បឿនលឿន និងសុវត្ថិភាពប្រភេទជាមួយ Pydantic។",
      description:
        "សិក្សាពីរបៀបបង្កើត Python backend ទំនើប។ អ្នកនឹងរៀបចំផ្លូវ API ផ្ទៀងផ្ទាត់ទិន្នន័យជាមួយ Pydantic ភ្ជាប់ PostgreSQL និងធ្វើតេស្តស្វ័យប្រវត្តិ។",
      durationLabel: "16 ម៉ោង",
      updatedLabel: "ធ្វើបច្ចុប្បន្នភាព ធ្នូ 2026",
      instructorRole: "ស្ថាបត្យករប្រព័ន្ធ Backend",
      prerequisites: ["អនុគមន៍ និង classes ក្នុង Python", "យល់ដឹងមូលដ្ឋានពី HTTP"],
      learningOutcomes: [
        "បង្កើត REST endpoints ជាមួយ FastAPI និងឯកសារ OpenAPI ស្វ័យប្រវត្តិ",
        "ផ្ទៀងផ្ទាត់ទម្រង់សំណើ និងចម្លើយជាមួយ Pydantic v2",
        "រក្សាទុកទិន្នន័យជាមួយ SQLAlchemy 2.0 និង migrations",
        "សរសេរតេស្តរួមជាមួយ pytest និង TestClient",
      ],
      syllabus: [
        {
          title: "មូលដ្ឋាន HTTP & ការកំណត់ផ្លូវ FastAPI",
          duration: "3.5 ម៉ោង",
          summary: "Path parameters, ការផ្ទៀងផ្ទាត់ query, កូដស្ថានភាព និង OpenAPI។",
        },
        {
          title: "ការផ្ទៀងផ្ទាត់ទិន្នន័យជាមួយ Pydantic",
          duration: "4 ម៉ោង",
          summary: "Validators ផ្ទាល់ខ្លួន ម៉ូដែលជាន់គ្នា និងការឆ្លើយតបកំហុស។",
        },
        {
          title: "ការភ្ជាប់មូលដ្ឋានទិន្នន័យ & សិទ្ធិប្រើប្រាស់",
          duration: "5 ម៉ោង",
          summary: "ORM models, dependency injection និង JWT bearer auth។",
        },
        {
          title: "ការធ្វើតេស្ត & ការត្រៀមដាក់ឱ្យដំណើរការ",
          duration: "3.5 ម៉ោង",
          summary: "Pytest fixtures ការកំណត់បរិស្ថាន និងការពិនិត្យ container។",
        },
      ],
    },
    "py-data-structures-algorithms": {
      title: "រចនាសម្ព័ន្ធទិន្នន័យ និងក្បួនដោះស្រាយក្នុង Python",
      subtitle: "បង្កើនល្បឿនដោះស្រាយបញ្ហាជាមួយ trees, graphs, sorting និង Big-O។",
      description:
        "ត្រៀមខ្លួនសម្រាប់ការសម្ភាសន៍បច្ចេកទេស និងសរសេរកូដកាន់តែលឿន។ អនុវត្ត stacks, queues, hash maps, trees និង graph traversals ក្នុង Python។",
      durationLabel: "19 ម៉ោង",
      updatedLabel: "ធ្វើបច្ចុប្បន្នភាព តុលា 2026",
      instructorRole: "វិស្វករកម្មវិធីជាន់ខ្ពស់",
      prerequisites: ["មូលដ្ឋានគ្រឹះ Python 3 ឬកម្រិតប្រហាក់ប្រហែល"],
      learningOutcomes: [
        "វិភាគភាពស្មុគស្មាញពេលវេលា និងទំហំដោយប្រើ Big-O",
        "បង្កើត linked lists, stacks, queues, heaps និង hash tables",
        "រុករក trees និង graphs ជាមួយ BFS, DFS និង Dijkstra",
        "អនុវត្ត recursion, memoization និង dynamic programming",
      ],
      syllabus: [
        {
          title: "Big-O និងរចនាសម្ព័ន្ធលីនេអ៊ែរ",
          duration: "5 ម៉ោង",
          summary: "ការវិភាគ Big-O, dynamic arrays, linked lists, stacks និង queues។",
        },
        {
          title: "Hashing, Recursion & ការតម្រៀប",
          duration: "4.5 ម៉ោង",
          summary: "Hash maps, merge sort, quicksort និង binary search។",
        },
        {
          title: "Trees, Heaps & Graphs",
          duration: "5.5 ម៉ោង",
          summary: "Binary search trees, priority queues និងផ្លូវខ្លីបំផុត។",
        },
        {
          title: "គំរូ Dynamic Programming",
          duration: "4 ម៉ោង",
          summary: "Memoization ទល់នឹង tabulation លើបញ្ហាសំខាន់ៗ។",
        },
      ],
    },
    "py-automate-tasks": {
      title: "ធ្វើស្វ័យប្រវត្តិកម្មកិច្ចការប្រចាំថ្ងៃជាមួយ Python",
      subtitle: "កាត់បន្ថយការរៀបចំឯកសារ ការបញ្ចូល PDF និងរបាយការណ៍ដដែលៗ។",
      description:
        "ប្រើ Python ភ្លាមៗលើការងារការិយាល័យ និងអ្នកអភិវឌ្ឍន៍។ បង្កើតស្គ្រីបប្តូរឈ្មោះឯកសារ ទាញទិន្នន័យតារាង និងបង្កើតរបាយការណ៍ស្វ័យប្រវត្តិ។",
      durationLabel: "4 ម៉ោង",
      updatedLabel: "ធ្វើបច្ចុប្បន្នភាព វិច្ឆិកា 2026",
      instructorRole: "អ្នកជំនាញ Developer Advocate",
      prerequisites: ["អថេរ និងរង្វិលជុំ Python មូលដ្ឋាន"],
      learningOutcomes: [
        "រុករកថតឯកសារ និងដំណើរការឯកសារជាក្រុមដោយសុវត្ថិភាពជាមួយ pathlib",
        "ទាញយក និងបម្លែងរបាយការណ៍ CSV និងសៀវភៅបញ្ជីដោយស្វ័យប្រវត្តិ",
        "ទាញយកទិន្នន័យ JSON ពី Web APIs ជាមួយ requests",
        "វេចខ្ចប់ស្គ្រីប CLI ជាមួយ argparse",
      ],
      syllabus: [
        {
          title: "ស្វ័យប្រវត្តិកម្មប្រព័ន្ធឯកសារជាមួយ pathlib",
          duration: "1.5 ម៉ោង",
          summary: "ការផ្គូផ្គងលំនាំ ការផ្លាស់ទីឯកសារ និងការរៀបចំថត។",
        },
        {
          title: "ការងារជាមួយ CSV, Excel & APIs",
          duration: "1.5 ម៉ោង",
          summary: "ការទាញទិន្នន័យផ្ទាល់ និងការបង្កើតសន្លឹកសង្ខេប។",
        },
        {
          title: "CLI Flags & ការកំណត់កាលវិភាគ",
          duration: "1 ម៉ោង",
          summary: "ការបន្ថែមជម្រើស command-line និងកំណត់ហេតុ។",
        },
      ],
    },
    "py-ml-career-path": {
      title: "វិស្វករ Machine Learning & AI",
      subtitle: "បង្កើត វាយតម្លៃ និងដាក់ឱ្យដំណើរការម៉ូដែល supervised និង neural networks។",
      description:
        "ផ្លូវអាជីពពេញលេញចាប់ពី feature engineering និង scikit-learn រហូតដល់ deep learning និងការវាយតម្លៃម៉ូដែលក្នុងក្រុមវិស្វកម្មពិតប្រាកដ។",
      durationLabel: "42 ម៉ោង",
      updatedLabel: "ធ្វើបច្ចុប្បន្នភាព ធ្នូ 2026",
      instructorRole: "អ្នកអប់រំ ML ចម្បង",
      prerequisites: ["មូលដ្ឋាន Python", "ពិជគណិត និងស្ថិតិកម្រិតដំបូង"],
      learningOutcomes: [
        "បណ្តុះបណ្តាលម៉ូដែល regression, classification និង clustering ជាមួយ scikit-learn",
        "ការពារ data leakage ដោយប្រើ ColumnTransformer និង cross-validation",
        "បង្កើត និងកែសម្រួល neural networks ជាមួយ PyTorch",
        "តាមដានការពិសោធន៍ និងបម្រើការទស្សន៍ទាយតាម API",
      ],
      syllabus: [
        {
          title: "Feature Engineering & ម៉ូដែល Supervised",
          duration: "12 ម៉ោង",
          summary: "Linear models, tree ensembles និងការវាស់ precision/recall។",
        },
        {
          title: "Unsupervised Learning & ប្រព័ន្ធណែនាំ",
          duration: "9 ម៉ោង",
          summary: "Clustering, PCA និង collaborative filtering។",
        },
        {
          title: "Deep Learning ជាមួយ PyTorch",
          duration: "12 ម៉ោង",
          summary: "Tensors, autograd, CNNs និងមូលដ្ឋាន fine-tuning។",
        },
        {
          title: "ការវេចខ្ចប់ និងការបម្រើម៉ូដែល",
          duration: "9 ម៉ោង",
          summary: "Serialization ការត្រួតពិនិត្យ និងការរចនា inference API។",
        },
      ],
    },
    "py-oop-design": {
      title: "ការសរសេរកម្មវិធីតម្រង់ទិសវត្ថុ (OOP) ក្នុង Python",
      subtitle: "សរសេរកូដដែលងាយថែទាំជាមួយ classes, dataclasses, protocols និង inheritance។",
      description:
        "ឈានទៅមុខលើសពីស្គ្រីបធម្មតាដោយគំរូទិន្នន័យច្បាស់លាស់។ ស្វែងយល់ពី encapsulation, composition, dunder methods និង dataclasses។",
      durationLabel: "7 ម៉ោង",
      updatedLabel: "ធ្វើបច្ចុប្បន្នភាព តុលា 2026",
      instructorRole: "វិស្វករកម្មវិធីសិក្សាជាន់ខ្ពស់",
      prerequisites: ["អនុគមន៍ និងបណ្តុំទិន្នន័យ Python មូលដ្ឋាន"],
      learningOutcomes: [
        "រចនា classes ដែលមានតួនាទីច្បាស់លាស់ និង properties",
        "កាត់បន្ថយកូដដដែលៗដោយប្រើ dataclasses និង type annotations",
        "អនុវត្ត iteration, comparison និង context manager protocols",
        "ជ្រើសរើស composition ទល់នឹង inheritance បានសមស្រប",
      ],
      syllabus: [
        {
          title: "Classes, Instances & Encapsulation",
          duration: "2.5 ម៉ោង",
          summary: "Attributes, methods, @property និង class methods។",
        },
        {
          title: "Dunder Methods & Dataclasses",
          duration: "2.5 ម៉ោង",
          summary: "Operator overloading និង immutable value objects។",
        },
        {
          title: "Inheritance, Mixins & Composition",
          duration: "2 ម៉ោង",
          summary: "Abstract base classes និងការកែលម្អរចនាសម្ព័ន្ធ class។",
        },
      ],
    },
    "py-sql-analytics": {
      title: "ការប្រើប្រាស់មូលដ្ឋានទិន្នន័យ SQL ក្នុង Python",
      subtitle: "សួរទិន្នន័យ SQLite & PostgreSQL ដោយសុវត្ថិភាព និងរចនាទំនាក់ទំនងតារាង។",
      description:
        "ភ្ជាប់កូដកម្មវិធីទៅមូលដ្ឋានទិន្នន័យទំនាក់ទំនង។ រៀន parameterized queries ជាមួយ sqlite3 ការគ្រប់គ្រង connection និង SQLAlchemy ORM។",
      durationLabel: "8 ម៉ោង",
      updatedLabel: "ធ្វើបច្ចុប្បន្នភាព វិច្ឆិកា 2026",
      instructorRole: "ស្ថាបត្យករប្រព័ន្ធ Backend",
      prerequisites: ["Python មូលដ្ឋាន", "SQL SELECT មូលដ្ឋាន"],
      learningOutcomes: [
        "ប្រតិបត្តិ parameterized queries ដោយសុវត្ថិភាពគ្មានហានិភ័យ SQL injection",
        "គ្រប់គ្រង transactions, rollbacks និង connections",
        "គូសផែនទីទំនាក់ទំនងតារាងជាមួយ SQLAlchemy ORM",
        "នាំចេញលទ្ធផលទៅកាន់ pandas សម្រាប់របាយការណ៍",
      ],
      syllabus: [
        {
          title: "DB-API & Parameterized Queries",
          duration: "2.5 ម៉ោង",
          summary: "Cursors, transactions និងការការពារ SQL injection ក្នុង sqlite3។",
        },
        {
          title: "SQLAlchemy Core & ORM",
          duration: "3.5 ម៉ោង",
          summary: "Declarative models, relationships និង eager loading។",
        },
        {
          title: "Migrations & លំហូររបាយការណ៍",
          duration: "2 ម៉ោង",
          summary: "ការគ្រប់គ្រង schema ជាមួយ Alembic និងការនាំចេញទិន្នន័យ។",
        },
      ],
    },
    "py-testing-pytest": {
      title: "ការធ្វើតេស្តស្វ័យប្រវត្តិជាមួយ pytest",
      subtitle: "បញ្ជូនកូដ Python គួរឱ្យទុកចិត្តដោយប្រើ fixtures, parametrization និង mocking។",
      description:
        "ជំនួសការពិនិត្យកំហុសដោយដៃជាមួយឈុតតេស្តស្វ័យប្រវត្តិ។ ស្ទាត់ជំនាញ pytest assertions, fixtures, monkeypatching និង coverage។",
      durationLabel: "4.5 ម៉ោង",
      updatedLabel: "ធ្វើបច្ចុប្បន្នភាព វិច្ឆិកា 2026",
      instructorRole: "វិស្វករកម្មវិធីជាន់ខ្ពស់",
      prerequisites: ["ចេះសរសេរអនុគមន៍ និងម៉ូឌុល Python"],
      learningOutcomes: [
        "រៀបចំឈុតតេស្ត unit និង integration លឿនជាមួយ pytest",
        "កាត់បន្ថយការរៀបចំតេស្តដដែលៗដោយប្រើ scoped fixtures",
        "ធ្វើតេស្តករណីពិសេសជាច្រើនជាមួយ @pytest.mark.parametrize",
        "ញែកការហៅ API ខាងក្រៅដោយប្រើ mocks និង monkeypatch",
      ],
      syllabus: [
        {
          title: "មូលដ្ឋាន Pytest & Assertions",
          duration: "1.5 ម៉ោង",
          summary: "ការស្វែងរកតេស្ត assertions និងការពិនិត្យករណីលើកលែង។",
        },
        {
          title: "Fixtures & Parametrization",
          duration: "1.5 ម៉ោង",
          summary: "conftest.py វិសាលភាព fixture និងតេស្តផ្អែកលើទិន្នន័យ។",
        },
        {
          title: "Mocking & លំហូរ Coverage",
          duration: "1.5 ម៉ោង",
          summary: "ការ Mock បណ្តាញ និងការអានរបាយការណ៍ coverage។",
        },
      ],
    },
    "py-async-concurrency": {
      title: "កម្មវិធីអសមកាល (Async) និង Concurrency ក្នុង Python",
      subtitle: "បង្កើនប្រសិទ្ធភាព I/O ខ្ពស់ជាមួយ asyncio, threading និង multiprocessing។",
      description:
        "យល់ដឹងពីពេលវេលាដែល GIL សំខាន់ និងរបៀបជ្រើសរើស concurrency primitive សមស្រប។ បង្កើត async clients និង worker pools។",
      durationLabel: "9 ម៉ោង",
      updatedLabel: "ធ្វើបច្ចុប្បន្នភាព ធ្នូ 2026",
      instructorRole: "ស្ថាបត្យករប្រព័ន្ធ Backend",
      prerequisites: ["Python កម្រិតមធ្យម", "យល់ដឹងពីអនុគមន៍ និង HTTP"],
      learningOutcomes: [
        "សម្របសម្រួលប្រតិបត្តិការ I/O រាប់ពាន់ក្នុងពេលតែមួយជាមួយ asyncio",
        "ការពារ race conditions ដោយប្រើ Semaphores និង TaskGroups",
        "ប្រៀបធៀប asyncio, ThreadPoolExecutor និង ProcessPoolExecutor",
        "ដោះស្រាយ async deadlocks និងកំណត់ timeouts ច្បាស់លាស់",
      ],
      syllabus: [
        {
          title: "Event Loops, Coroutines & Tasks",
          duration: "3 ម៉ោង",
          summary: "ដំណើរការ async/await និង TaskGroups។",
        },
        {
          title: "Rate Limiting, Queues & Timeouts",
          duration: "3.5 ម៉ោង",
          summary: "Producer-consumer queues និងការលុបចោលដោយសុវត្ថិភាព។",
        },
        {
          title: "Threads ទល់នឹង Processes ក្នុងការអនុវត្ត",
          duration: "2.5 ម៉ោង",
          summary: "ការជ្រើសរើស concurrent.futures សម្រាប់ I/O និង CPU។",
        },
      ],
    },
    "py-guided-weather-cli": {
      title: "បង្កើតផ្ទាំងព្យាករណ៍អាកាសធាតុ CLI",
      subtitle: "គម្រោងណែនាំ៖ ទាញទិន្នន័យអាកាសធាតុផ្ទាល់ រក្សាទុក cache និងបង្ហាញលើ Terminal។",
      description:
        "អនុវត្តជំនាញ Python របស់អ្នកក្នុងគម្រោងផលប័ត្រ។ អ្នកនឹងប្រើប្រាស់ weather API គ្រប់គ្រង cache JSON និងរៀបចំតារាងលើ Terminal។",
      durationLabel: "3 ម៉ោង",
      updatedLabel: "ធ្វើបច្ចុប្បន្នភាព តុលា 2026",
      instructorRole: "អ្នកជំនាញ Developer Advocate",
      prerequisites: ["វាក្យសម្ព័ន្ធ Python មូលដ្ឋាន និង dictionaries"],
      learningOutcomes: [
        "សួរ REST API និងផ្ទៀងផ្ទាត់ចម្លើយដោយសុវត្ថិភាព",
        "រក្សាទុកទិន្នន័យ API ក្នុងមូលដ្ឋានជាមួយពេលផុតកំណត់",
        "រៀបចំលទ្ធផលជាជួរឈរស្អាតលើ Terminal",
      ],
      syllabus: [
        {
          title: "ការរៀបចំគម្រោង & API Client",
          duration: "1 ម៉ោង",
          summary: "ការបង្កើត virtual environment និងការទាញ JSON។",
        },
        {
          title: "Caching & ការរចនា Terminal",
          duration: "2 ម៉ោង",
          summary: "ការបន្ថែម TTL cache និងមុខងារស្វែងរកទីក្រុង។",
        },
      ],
    },
    "py-nlp-llm-workflows": {
      title: "លំហូរការងារ NLP & LLM ក្នុង Python",
      subtitle: "បង្កើតការស្វែងរកតាមអត្ថន័យ embeddings pipelines និងការចាត់ថ្នាក់អត្ថបទ។",
      description:
        "ឈានចូលវិស្វកម្មភាសាធម្មជាតិទំនើបជាមួយ Python។ ប្រៀបធៀប TF-IDF ជាមួយ vector embeddings និងរៀបចំលំហូរទាញយកទិន្នន័យអត្ថបទ។",
      durationLabel: "14 ម៉ោង",
      updatedLabel: "ធ្វើបច្ចុប្បន្នភាព ធ្នូ 2026",
      instructorRole: "អ្នកអប់រំ ML ចម្បង",
      prerequisites: ["ស្ទាត់ជំនាញ Python", "បទពិសោធន៍ pandas & NumPy មូលដ្ឋាន"],
      learningOutcomes: [
        "ដំណើរការ Tokenize និងបំបែកឯកសារជាផ្នែកៗ",
        "បង្កើតលិបិក្រមស្វែងរក keyword + vector semantic",
        "វាយតម្លៃគុណភាពស្វែងរកជាមួយ recall@k និង MRR",
        "ផ្ទៀងផ្ទាត់ទិន្នន័យ JSON ចេញពី LLM ជាប្រព័ន្ធ",
      ],
      syllabus: [
        {
          title: "ដំណើរការអត្ថបទ & មូលដ្ឋាន TF-IDF",
          duration: "3.5 ម៉ោង",
          summary: "Tokenization, TF-IDF និង linear classifiers។",
        },
        {
          title: "Embeddings & Vector Search",
          duration: "5.5 ម៉ោង",
          summary: "Cosine similarity យុទ្ធសាស្ត្រ chunking និងការវាស់ស្ទង់។",
        },
        {
          title: "ការទាញយកទិន្នន័យ & Guardrails",
          duration: "5 ម៉ោង",
          summary: "Prompt templates, Pydantic schemas និង regression evals។",
        },
      ],
    },
    "py-data-viz-plotly": {
      title: "ផ្ទាំងទិន្នន័យអន្តរកម្មជាមួយ Python",
      subtitle: "បំប្លែង notebooks ទៅជាផ្ទាំងគ្រប់គ្រងគេហទំព័រអន្តរកម្មជាមួយ Plotly។",
      description:
        "រៀនបង្កើតក្រាហ្វិកលើសពីរូបភាពថេរ។ រចនាផ្ទាំងវិភាគដែលមានតម្រងច្រើន hover tooltips និងរចនាសម្ព័ន្ធច្បាស់លាស់។",
      durationLabel: "6 ម៉ោង",
      updatedLabel: "ធ្វើបច្ចុប្បន្នភាព វិច្ឆិកា 2026",
      instructorRole: "អ្នកវិទ្យាសាស្ត្រទិន្នន័យជាន់ខ្ពស់",
      prerequisites: ["មូលដ្ឋាន pandas DataFrames"],
      learningOutcomes: [
        "បង្កើតក្រាហ្វិក time-series, scatter និងផែនទីអន្តរកម្មក្នុង Plotly",
        "ភ្ជាប់ dropdowns និងជួរកាលបរិច្ឆេទដើម្បីធ្វើបច្ចុប្បន្នភាពក្រាហ្វិក",
        "អនុវត្តពណ៌សមស្រប និងឋានានុក្រមអក្សរច្បាស់លាស់",
      ],
      syllabus: [
        {
          title: "ក្រាហ្វិកអន្តរកម្មជាមួយ Plotly Express",
          duration: "2.5 ម៉ោង",
          summary: "Hover templates ចំណារពន្យល់ និងទំហំឆ្លើយតប។",
        },
        {
          title: "ប្លង់ Dashboard មានឧបករណ៍ត្រួតពិនិត្យច្រើន",
          duration: "3.5 ម៉ោង",
          summary: "Callbacks, កាតសង្ខេប KPI និងការដាក់ឱ្យដំណើរការ។",
        },
      ],
    },
    "py-backend-career-path": {
      title: "វិស្វករ Backend ជាមួយ Python",
      subtitle: "ស្ទាត់ជំនាញស្ថាបត្យកម្ម Python មូលដ្ឋានទិន្នន័យ caching តេស្ត និង cloud APIs។",
      description:
        "ផ្លូវអាជីពពេញលេញសម្រាប់វិស្វករ backend។ ចាប់ពីការរចនា OOP និង SQL រហូតដល់សេវា FastAPI ការងារផ្ទៃខាងក្រោយ និង CI pipelines។",
      durationLabel: "36 ម៉ោង",
      updatedLabel: "ធ្វើបច្ចុប្បន្នភាព ធ្នូ 2026",
      instructorRole: "ស្ថាបត្យករប្រព័ន្ធ Backend",
      prerequisites: ["មិនតម្រូវឱ្យមានបទពិសោធន៍ backend ជាមុនទេ"],
      learningOutcomes: [
        "រចនាកញ្ចប់ Python ម៉ូឌុលជាមួយ type hints",
        "រចនាតារាង PostgreSQL និងសរសេរសំណួរមានប្រសិទ្ធភាព",
        "បង្កើតសេវា FastAPI ដែលមានការផ្ទៀងផ្ទាត់សិទ្ធិ",
        "សរសេរឈុតតេស្ត pytest និងដាក់ក្នុង container",
      ],
      syllabus: [
        {
          title: "Python ទំនើប & ស្ថាបត្យកម្មស្អាត",
          duration: "9 ម៉ោង",
          summary: "Typing, virtual environments, packaging និង OOP។",
        },
        {
          title: "មូលដ្ឋានទិន្នន័យទំនាក់ទំនង & គំរូទិន្នន័យ",
          duration: "9 ម៉ោង",
          summary: "មូលដ្ឋាន PostgreSQL, indexing និង SQLAlchemy 2.0។",
        },
        {
          title: "Web APIs ផលិតកម្ម & Caching",
          duration: "10 ម៉ោង",
          summary: "FastAPI, auth flows, Redis caching និង rate limiting។",
        },
        {
          title: "ការធ្វើតេស្ត ការត្រួតពិនិត្យ & គម្រោងបញ្ចប់",
          duration: "8 ម៉ោង",
          summary: "ឈុត pytest, structured logging និងគម្រោង Docker។",
        },
      ],
    },
  },
  fr: {
    "py-core-foundations": {
      title: "Maîtriser les bases de Python 3",
      subtitle: "Apprenez la syntaxe Python, le contrôle de flux, les fonctions et la logique.",
      description:
        "Partez de zéro et acquérez une solide maîtrise de Python 3 moderne. Vous écrirez des scripts lisibles, manipulerez listes et dictionnaires, gérerez les erreurs et structurerez des fonctions réutilisables.",
      durationLabel: "18 heures",
      updatedLabel: "Mis à jour nov. 2026",
      instructorRole: "Ingénieure pédagogique principale",
      prerequisites: ["Aucune expérience préalable en programmation requise"],
      learningOutcomes: [
        "Écrire des programmes Python 3 propres avec variables, boucles et conditions",
        "Organiser des données complexes avec listes, tuples, ensembles et dictionnaires",
        "Construire des fonctions modulaires et gérer proprement les exceptions",
        "Lire et écrire des fichiers avec les context managers et la bibliothèque standard",
      ],
      syllabus: [
        {
          title: "Premiers pas avec la syntaxe Python",
          duration: "3 heures",
          summary: "Variables, types primitifs, formatage de chaînes et entrées/sorties.",
        },
        {
          title: "Contrôle de flux et itération",
          duration: "4,5 heures",
          summary: "Conditions, expressions booléennes, boucles for/while et compréhensions.",
        },
        {
          title: "Fonctions, portée et modules",
          duration: "5 heures",
          summary: "Paramètres, valeurs de retour, lambdas et import de paquets.",
        },
        {
          title: "Dictionnaires, fichiers et mini-projets",
          duration: "5,5 heures",
          summary: "Recherches structurées, analyse CSV/JSON et projet CLI.",
        },
      ],
    },
    "py-data-analysis-path": {
      title: "Analyser des données avec Python",
      subtitle: "Passez des tableurs à l'analyse reproductible avec pandas, NumPy et Matplotlib.",
      description:
        "Conçu pour les futurs analystes, ce parcours enseigne le nettoyage de jeux de données, les résumés statistiques, les jointures et la visualisation claire de résultats.",
      durationLabel: "28 heures",
      updatedLabel: "Mis à jour déc. 2026",
      instructorRole: "Data Scientist senior",
      prerequisites: ["Aisance de base avec les tableaux ou tableurs"],
      learningOutcomes: [
        "Nettoyer, remodeler et agréger de grands jeux de données avec pandas",
        "Effectuer des calculs vectorisés rapides avec les tableaux NumPy",
        "Concevoir des graphiques exploratoires clairs avec Matplotlib et Seaborn",
        "Réaliser des tests d'hypothèse A/B avec les outils statistiques SciPy",
      ],
      syllabus: [
        {
          title: "Introduction à Python pour l'analyse",
          duration: "5 heures",
          summary: "Structures Python adaptées à la manipulation tabulaire.",
        },
        {
          title: "Calcul numérique avec NumPy",
          duration: "6 heures",
          summary: "Tableaux, broadcasting, masques booléens et statistiques.",
        },
        {
          title: "Préparation des données avec pandas",
          duration: "9 heures",
          summary: "Filtrage, pipelines groupby, fusion et valeurs manquantes.",
        },
        {
          title: "Visualisation et tests d'hypothèses",
          duration: "8 heures",
          summary: "Graphiques multi-panneaux, distributions et intervalles de confiance.",
        },
      ],
    },
    "py-fastapi-web-services": {
      title: "Créer des API web avec Python & FastAPI",
      subtitle: "Concevez des API REST rapides et typées avec validation Pydantic et async.",
      description:
        "Découvrez comment sont construits les backends Python en production : routage, schémas Pydantic, persistance PostgreSQL avec SQLAlchemy et tests automatisés.",
      durationLabel: "16 heures",
      updatedLabel: "Mis à jour déc. 2026",
      instructorRole: "Architecte systèmes backend",
      prerequisites: ["Fonctions et classes Python", "Notions de base HTTP"],
      learningOutcomes: [
        "Créer des endpoints REST typés avec FastAPI et documentation OpenAPI",
        "Valider requêtes et réponses avec Pydantic v2",
        "Persister les données avec SQLAlchemy 2.0 et gérer les migrations",
        "Écrire des tests d'intégration avec pytest et TestClient",
      ],
      syllabus: [
        {
          title: "Bases HTTP et routage FastAPI",
          duration: "3,5 heures",
          summary: "Paramètres de chemin, validation de requêtes et OpenAPI.",
        },
        {
          title: "Validation de schémas avec Pydantic",
          duration: "4 heures",
          summary: "Validateurs personnalisés, modèles imbriqués et gestion d'erreurs.",
        },
        {
          title: "Base de données et authentification",
          duration: "5 heures",
          summary: "Modèles ORM, injection de dépendances et jetons JWT.",
        },
        {
          title: "Tests et préparation au déploiement",
          duration: "3,5 heures",
          summary: "Fixtures pytest, configuration et préparation Docker.",
        },
      ],
    },
    "py-data-structures-algorithms": {
      title: "Structures de données et algorithmes en Python",
      subtitle: "Gagnez en rapidité sur les arbres, graphes, tris et l'analyse Big-O.",
      description:
        "Préparez les entretiens techniques et écrivez un code plus performant en implémentant piles, files, tables de hachage, arbres et graphes en Python.",
      durationLabel: "19 heures",
      updatedLabel: "Mis à jour oct. 2026",
      instructorRole: "Ingénieur logiciel principal",
      prerequisites: ["Bases de Python 3 ou équivalent"],
      learningOutcomes: [
        "Analyser la complexité temporelle et spatiale avec la notation Big-O",
        "Implémenter listes chaînées, piles, files, tas et tables de hachage",
        "Parcourir arbres et graphes avec BFS, DFS et Dijkstra",
        "Appliquer récursivité, mémoïsation et programmation dynamique",
      ],
      syllabus: [
        {
          title: "Complexité asymptotique et structures linéaires",
          duration: "5 heures",
          summary: "Analyse Big-O, tableaux dynamiques, listes chaînées, piles et files.",
        },
        {
          title: "Hachage, récursivité et tris",
          duration: "4,5 heures",
          summary: "Tables de hachage, tri fusion, tri rapide et recherche binaire.",
        },
        {
          title: "Arbres, tas et graphes",
          duration: "5,5 heures",
          summary: "Arbres binaires de recherche, files de priorité et plus courts chemins.",
        },
        {
          title: "Modèles de programmation dynamique",
          duration: "4 heures",
          summary: "Mémoïsation descendante vs tabulation ascendante.",
        },
      ],
    },
    "py-automate-tasks": {
      title: "Automatiser les tâches quotidiennes avec Python",
      subtitle: "Supprimez le tri manuel de fichiers, la fusion PDF et les rapports répétitifs.",
      description:
        "Mettez Python immédiatement au service de votre productivité. Créez des scripts fiables pour renommer des fichiers, extraire des tableaux et automatiser vos rapports.",
      durationLabel: "4 heures",
      updatedLabel: "Mis à jour nov. 2026",
      instructorRole: "Developer Advocate",
      prerequisites: ["Variables et boucles Python de base"],
      learningOutcomes: [
        "Parcourir des dossiers et traiter des fichiers en lot avec pathlib",
        "Extraire et transformer automatiquement des rapports CSV et tableurs",
        "Récupérer des données JSON depuis des API web avec requests",
        "Empaqueter des scripts CLI réutilisables avec argparse",
      ],
      syllabus: [
        {
          title: "Automatisation du système de fichiers",
          duration: "1,5 heure",
          summary: "Correspondance de motifs, déplacements sûrs et organisation.",
        },
        {
          title: "Fichiers CSV, Excel et API",
          duration: "1,5 heure",
          summary: "Récupération de données en direct et feuilles de synthèse.",
        },
        {
          title: "Options CLI et planification",
          duration: "1 heure",
          summary: "Ajout d'options en ligne de commande et journalisation.",
        },
      ],
    },
    "py-ml-career-path": {
      title: "Ingénieur Machine Learning & IA",
      subtitle: "Construisez, évaluez et déployez des modèles supervisés et réseaux de neurones.",
      description:
        "Un parcours carrière complet allant du feature engineering et des pipelines scikit-learn jusqu'aux architectures de deep learning et au déploiement en production.",
      durationLabel: "42 heures",
      updatedLabel: "Mis à jour déc. 2026",
      instructorRole: "Formateur principal en ML",
      prerequisites: ["Fondamentaux Python", "Notions d'algèbre et statistiques"],
      learningOutcomes: [
        "Entraîner des modèles de régression, classification et clustering avec scikit-learn",
        "Éviter les fuites de données avec ColumnTransformer et la validation croisée",
        "Construire et affiner des réseaux neuronaux avec PyTorch",
        "Suivre les expériences et exposer les prédictions via une API",
      ],
      syllabus: [
        {
          title: "Feature Engineering & Modèles supervisés",
          duration: "12 heures",
          summary: "Modèles linéaires, forêts aléatoires et compromis précision/rappel.",
        },
        {
          title: "Apprentissage non supervisé & Recommandation",
          duration: "9 heures",
          summary: "Clustering, réduction ACP et filtrage collaboratif.",
        },
        {
          title: "Deep Learning avec PyTorch",
          duration: "12 heures",
          summary: "Tenseurs, autograd, CNN et bases du fine-tuning.",
        },
        {
          title: "Empaquetage et mise en production",
          duration: "9 heures",
          summary: "Sérialisation, détection de dérive et API d'inférence.",
        },
      ],
    },
    "py-oop-design": {
      title: "Programmation orientée objet en Python",
      subtitle: "Écrivez du code maintenable avec classes, dataclasses, protocoles et héritage.",
      description:
        "Allez au-delà des scripts simples en modélisant clairement votre domaine : encapsulation, composition, méthodes spéciales, dataclasses et typage structurel.",
      durationLabel: "7 heures",
      updatedLabel: "Mis à jour oct. 2026",
      instructorRole: "Ingénieure pédagogique principale",
      prerequisites: ["Fonctions et collections Python de base"],
      learningOutcomes: [
        "Concevoir des classes aux responsabilités claires et propriétés dédiées",
        "Réduire le code répétitif grâce aux dataclasses et annotations de type",
        "Implémenter des protocoles d'itération, comparaison et gestion de contexte",
        "Choisir judicieusement entre composition et héritage",
      ],
      syllabus: [
        {
          title: "Classes, instances et encapsulation",
          duration: "2,5 heures",
          summary: "Attributs, méthodes, descripteurs @property et méthodes de classe.",
        },
        {
          title: "Méthodes spéciales et Dataclasses",
          duration: "2,5 heures",
          summary: "Surcharge d'opérateurs, représentation et objets immuables.",
        },
        {
          title: "Héritage, Mixins et Composition",
          duration: "2 heures",
          summary: "Classes abstraites et refactorisation de hiérarchies rigides.",
        },
      ],
    },
    "py-sql-analytics": {
      title: "Bases de données SQL avec Python",
      subtitle: "Interrogez SQLite et PostgreSQL en sécurité et modélisez vos relations.",
      description:
        "Reliez votre code applicatif aux bases relationnelles. Maîtrisez les requêtes paramétrées avec sqlite3, les pools de connexions et SQLAlchemy ORM.",
      durationLabel: "8 heures",
      updatedLabel: "Mis à jour nov. 2026",
      instructorRole: "Architecte systèmes backend",
      prerequisites: ["Bases Python", "Notions de requêtes SQL SELECT"],
      learningOutcomes: [
        "Exécuter des requêtes paramétrées sans risque d'injection SQL",
        "Gérer transactions, rollbacks et cycles de vie des connexions",
        "Modéliser des relations un-à-plusieurs et plusieurs-à-plusieurs avec SQLAlchemy",
        "Exporter directement les résultats vers pandas pour vos rapports",
      ],
      syllabus: [
        {
          title: "DB-API et requêtes paramétrées",
          duration: "2,5 heures",
          summary: "Curseurs, transactions et protection contre l'injection SQL.",
        },
        {
          title: "SQLAlchemy Core & ORM",
          duration: "3,5 heures",
          summary: "Modèles déclaratifs, relations, chargement et sessions.",
        },
        {
          title: "Migrations et pipelines de reporting",
          duration: "2 heures",
          summary: "Gestion de schéma avec Alembic et exports analytiques.",
        },
      ],
    },
    "py-testing-pytest": {
      title: "Tests automatisés avec pytest",
      subtitle: "Livrez un code Python fiable avec fixtures, paramétrage, mocks et couverture.",
      description:
        "Remplacez le débogage manuel par des suites de tests automatisés rapides. Maîtrisez les assertions pytest, fixtures réutilisables et monkeypatching.",
      durationLabel: "4,5 heures",
      updatedLabel: "Mis à jour nov. 2026",
      instructorRole: "Ingénieur logiciel principal",
      prerequisites: ["Aisance dans l'écriture de fonctions et modules Python"],
      learningOutcomes: [
        "Structurer des tests unitaires et d'intégration rapides avec pytest",
        "Éliminer les configurations répétitives avec des fixtures",
        "Tester des dizaines de cas limites avec @pytest.mark.parametrize",
        "Isoler les appels API externes avec mocks et monkeypatch",
      ],
      syllabus: [
        {
          title: "Essentiels Pytest et assertions",
          duration: "1,5 heure",
          summary: "Découverte des tests, assertions et vérification d'exceptions.",
        },
        {
          title: "Fixtures et paramétrage",
          duration: "1,5 heure",
          summary: "Partage conftest.py, portées et tests pilotés par les données.",
        },
        {
          title: "Mocking et couverture de code",
          duration: "1,5 heure",
          summary: "Simulation réseau et analyse de la couverture de branches.",
        },
      ],
    },
    "py-async-concurrency": {
      title: "Python asynchrone et concurrence",
      subtitle: "Débloquez de hautes performances E/S avec asyncio, threads et processus.",
      description:
        "Comprenez l'impact du GIL et choisissez la bonne primitive de concurrence. Construisez des clients API limités en débit et des pools de travailleurs.",
      durationLabel: "9 heures",
      updatedLabel: "Mis à jour déc. 2026",
      instructorRole: "Architecte systèmes backend",
      prerequisites: ["Python intermédiaire", "Connaissance des fonctions et HTTP"],
      learningOutcomes: [
        "Orchestrer des milliers d'opérations E/S concurrentes avec asyncio",
        "Éviter les conditions de course avec Semaphores et TaskGroups",
        "Comparer asyncio, ThreadPoolExecutor et ProcessPoolExecutor",
        "Déboguer les blocages async et appliquer des timeouts propres",
      ],
      syllabus: [
        {
          title: "Boucles d'événements, coroutines et tâches",
          duration: "3 heures",
          summary: "Fonctionnement interne d'async/await et TaskGroups.",
        },
        {
          title: "Limitation de débit, files et timeouts",
          duration: "3,5 heures",
          summary: "Files producteur-consommateur et annulation propre.",
        },
        {
          title: "Threads vs Processus en pratique",
          duration: "2,5 heures",
          summary: "Choisir concurrent.futures selon la charge E/S ou CPU.",
        },
      ],
    },
    "py-guided-weather-cli": {
      title: "Créer un tableau météo CLI en direct",
      subtitle: "Projet guidé : récupérer les prévisions, mettre en cache et afficher en terminal.",
      description:
        "Mettez Python en pratique avec un projet prêt pour votre portfolio. Interrogez une API météo, gérez le cache JSON local et formatez des tableaux clairs.",
      durationLabel: "3 heures",
      updatedLabel: "Mis à jour oct. 2026",
      instructorRole: "Developer Advocate",
      prerequisites: ["Syntaxe Python de base et dictionnaires"],
      learningOutcomes: [
        "Interroger une API REST et valider les réponses inattendues",
        "Mettre en cache les données localement avec expiration",
        "Formater des tableaux multi-colonnes dans le terminal",
      ],
      syllabus: [
        {
          title: "Configuration et client API",
          duration: "1 heure",
          summary: "Environnement virtuel et récupération des prévisions JSON.",
        },
        {
          title: "Mise en cache et affichage terminal",
          duration: "2 heures",
          summary: "Ajout du cache TTL et recherche interactive par ville.",
        },
      ],
    },
    "py-nlp-llm-workflows": {
      title: "Workflows NLP & LLM appliqués en Python",
      subtitle: "Construisez recherche sémantique, pipelines d'embeddings et classifieurs.",
      description:
        "Plongez dans l'ingénierie du langage naturel avec Python. Comparez TF-IDF aux vecteurs denses, mesurez le rappel et structurez vos extractions de texte.",
      durationLabel: "14 heures",
      updatedLabel: "Mis à jour déc. 2026",
      instructorRole: "Formateur principal en ML",
      prerequisites: ["Maîtrise de Python", "Bases de pandas et NumPy"],
      learningOutcomes: [
        "Prétraiter, tokeniser et découper des collections de documents",
        "Construire des index de recherche hybride mots-clés + vecteurs",
        "Évaluer la qualité de recherche avec recall@k et MRR",
        "Valider de manière déterministe les sorties JSON de LLM",
      ],
      syllabus: [
        {
          title: "Traitement de texte et bases classiques",
          duration: "3,5 heures",
          summary: "Tokenisation, vectorisation TF-IDF et classifieurs linéaires.",
        },
        {
          title: "Embeddings et recherche vectorielle",
          duration: "5,5 heures",
          summary: "Similarité cosinus, stratégies de découpage et benchmarks.",
        },
        {
          title: "Extraction structurée et garde-fous",
          duration: "5 heures",
          summary: "Modèles de prompts, schémas Pydantic et évaluations.",
        },
      ],
    },
    "py-data-viz-plotly": {
      title: "Tableaux de bord interactifs avec Python",
      subtitle: "Transformez vos notebooks en tableaux de bord web interactifs avec Plotly.",
      description:
        "Allez au-delà des graphiques statiques. Créez des tableaux de bord multi-filtres avec infobulles liées et hiérarchie visuelle soignée.",
      durationLabel: "6 heures",
      updatedLabel: "Mis à jour nov. 2026",
      instructorRole: "Data Scientist senior",
      prerequisites: ["Bases des DataFrames pandas"],
      learningOutcomes: [
        "Créer des graphiques interactifs temporels, nuages et cartes avec Plotly",
        "Relier menus déroulants et sélecteurs de dates aux graphiques",
        "Appliquer des palettes accessibles et une hiérarchie lisible",
      ],
      syllabus: [
        {
          title: "Graphiques interactifs avec Plotly Express",
          duration: "2,5 heures",
          summary: "Infobulles personnalisées, annotations et responsive.",
        },
        {
          title: "Mise en page multi-contrôles",
          duration: "3,5 heures",
          summary: "Callbacks, cartes KPI et déploiement du tableau de bord.",
        },
      ],
    },
    "py-backend-career-path": {
      title: "Ingénieur Backend Python",
      subtitle: "Maîtrisez architecture Python, bases relationnelles, cache, tests et API cloud.",
      description:
        "Notre parcours carrière complet pour devenir ingénieur backend Python : POO, modélisation SQL, microservices FastAPI, tâches de fond et pipelines CI.",
      durationLabel: "36 heures",
      updatedLabel: "Mis à jour déc. 2026",
      instructorRole: "Architecte systèmes backend",
      prerequisites: ["Aucune expérience backend préalable requise"],
      learningOutcomes: [
        "Architecturer des paquets Python modulaires et typés",
        "Concevoir des schémas PostgreSQL normalisés et requêtes efficaces",
        "Créer des services FastAPI authentifiés avec files de tâches",
        "Écrire des suites pytest complètes et conteneuriser vos services",
      ],
      syllabus: [
        {
          title: "Python moderne et architecture propre",
          duration: "9 heures",
          summary: "Typage, environnements virtuels, packaging et POO.",
        },
        {
          title: "Bases relationnelles et modélisation",
          duration: "9 heures",
          summary: "Fondamentaux PostgreSQL, indexation et SQLAlchemy 2.0.",
        },
        {
          title: "API web de production et mise en cache",
          duration: "10 heures",
          summary: "FastAPI, authentification, cache Redis et limitation de débit.",
        },
        {
          title: "Tests, observabilité et projet final",
          duration: "8 heures",
          summary: "Suites pytest, journaux structurés et déploiement Docker.",
        },
      ],
    },
  },
};

export function getLocalizedCourse(course: Course, lang: Language): Course {
  if (lang === "en") return course;
  const localized = COURSE_TRANSLATIONS[lang]?.[course.id];
  if (!localized) return course;

  return {
    ...course,
    title: localized.title,
    subtitle: localized.subtitle,
    description: localized.description,
    durationLabel: localized.durationLabel,
    updatedLabel: localized.updatedLabel,
    prerequisites: localized.prerequisites,
    learningOutcomes: localized.learningOutcomes,
    instructor: {
      ...course.instructor,
      role: localized.instructorRole,
    },
    syllabus: course.syllabus.map((mod, idx) => {
      const locMod = localized.syllabus[idx];
      if (!locMod) return mod;
      return {
        ...mod,
        title: locMod.title,
        duration: locMod.duration,
        summary: locMod.summary,
      };
    }),
  };
}
