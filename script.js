document.addEventListener("DOMContentLoaded", () => {
    // ==============================================================================
    // Chapter 16 MCQs Data - Chemical Industries
    // ==============================================================================
    const questions_data = [
        // Metallurgy Section
        {"question": "What is the science of extracting metals from their ores called?", "urdu_question": "کچ دھاتوں سے دھاتیں نکالنے کی سائنس کو کیا کہتے ہیں؟", "options": ["Geology", "Metallurgy", "Chemistry", "Alchemy"], "answer": "Metallurgy"},
        {"question": "Which of the following are the solid natural materials found beneath the Earth's surface containing metals?", "urdu_question": "زمین کی سطح کے نیچے پائے جانے والے ٹھوس قدرتی مواد کو کیا کہتے ہیں جن میں دھاتیں ہوتی ہیں؟", "options": ["Ores", "Minerals", "Gangue", "Alloys"], "answer": "Minerals"},
        {"question": "What are the earthly and other impurities associated with minerals called?", "urdu_question": "معدنیات کے ساتھ ملی ہوئی زمینی اور دیگر ناخالص چیزوں کو کیا کہتے ہیں؟", "options": ["Slag", "Matte", "Flux", "Gangue"], "answer": "Gangue"},
        {"question": "From which of these can metals be extracted commercially at a low cost?", "urdu_question": "ان میں سے کس سے دھاتیں تجارتی طور پر کم قیمت پر نکالی جا سکتی ہیں؟", "options": ["All minerals", "Ores", "Compounds", "Elements"], "answer": "Ores"},
        {"question": "The Froth flotation process is based on the wetting characteristics of the ore and gangue with:", "urdu_question": "فروتھ فلوٹیشن کا عمل کچ دھات اور گینگو کی کس کے ساتھ گیلا ہونے کی خصوصیات پر مبنی ہے؟", "options": ["Acid and base", "Oil and water", "Two different metals", "Salt and water"], "answer": "Oil and water"},
        {"question": "Which process involves heating the concentrated ore to a high temperature in excess of air?", "urdu_question": "کون سا عمل گاڑھی کچ دھات کو ہوا کی زیادتی میں زیادہ درجہ حرارت پر گرم کرنے پر مشتمل ہے؟", "options": ["Smelting", "Roasting", "Bessemerization", "Refining"], "answer": "Roasting"},
        {"question": "What is the molten mixture of Cu₂S and FeS called?", "urdu_question": "Cu₂S اور FeS کے پگھلے ہوئے مرکب کو کیا کہتے ہیں؟", "options": ["Slag", "Gangue", "Matte", "Flux"], "answer": "Matte"},
        {"question": "The removal of gangue from the ore is known as:", "urdu_question": "کچ دھات سے گینگو کو ہٹانے کا عمل کیا کہلاتا ہے؟", "options": ["Extraction", "Refining", "Concentration", "Smelting"], "answer": "Concentration"},
        {"question": "In the smelting process, what is added to the roasted ore?", "urdu_question": "سمیلٹنگ کے عمل میں، بھنی ہوئی کچ دھات میں کیا ملایا جاتا ہے؟", "options": ["Only water", "Only coke", "Sand flux and coke", "Only sand flux"], "answer": "Sand flux and coke"},
        {"question": "Electrolytic refining of copper uses impure copper as the:", "urdu_question": "تانبے کی الیکٹرولائٹک ریفائننگ میں ناخالص تانبا کس طور پر استعمال ہوتا ہے؟", "options": ["Anode", "Cathode", "Electrolyte", "Salt bridge"], "answer": "Anode"},

        // Solvay's Process Section
        {"question": "Which of the following is NOT a raw material for Solvay's process?", "urdu_question": "درج ذیل میں سے کون سا سالوے کے عمل کے لیے خام مال نہیں ہے؟", "options": ["Sodium chloride (NaCl)", "Limestone (CaCO₃)", "Ammonia (NH₃)", "Sulphuric acid (H₂SO₄)"], "answer": "Sulphuric acid (H₂SO₄)"},
        {"question": "The principle of Solvay's process lies in the low solubility of what compound at low temperature?", "urdu_question": "سالوے کے عمل کا اصول کم درجہ حرارت پر کس مرکب کی کم حل پذیری میں ہے؟", "options": ["NaCl", "NH₄Cl", "NaHCO₃", "Na₂CO₃"], "answer": "NaHCO₃"},
        {"question": "In Solvay's process, what is the ammonical solution of NaCl called?", "urdu_question": "سالوے کے عمل میں، NaCl کے امونیکل محلول کو کیا کہتے ہیں؟", "options": ["Ammonical brine", "Salt solution", "Soda solution", "Lime water"], "answer": "Ammonical brine"},
        {"question": "Heating sodium bicarbonate (NaHCO₃) in the calcination step produces:", "urdu_question": "کیلسی نیشن کے مرحلے میں سوڈیم بائکاربونیٹ (NaHCO₃) کو گرم کرنے سے کیا بنتا ہے؟", "options": ["Sodium hydroxide", "Sodium oxide", "Sodium carbonate", "Sodium chloride"], "answer": "Sodium carbonate"},
        {"question": "Where is CO₂ prepared from in Solvay's process?", "urdu_question": "سالوے کے عمل میں CO₂ کہاں سے تیار کی جاتی ہے؟", "options": ["Burning of methane", "Heating limestone", "Reaction of acid with metal", "Air"], "answer": "Heating limestone"},
        {"question": "What is the main by-product of Solvay's process, which is also considered a waste?", "urdu_question": "سالوے کے عمل کا بنیادی ضمنی پروڈکٹ کیا ہے، جسے فضلہ بھی سمجھا جاتا ہے؟", "options": ["Ammonium chloride", "Calcium chloride", "Water", "Carbon dioxide"], "answer": "Calcium chloride"},
        {"question": "In which tower is ammonia recovered from ammonium chloride solution?", "urdu_question": "امونیم کلورائیڈ محلول سے امونیا کس ٹاور میں بازیاب کی جاتی ہے؟", "options": ["Carbonating tower", "Ammonia recovery tower", "Lime kiln", "Brine tank"], "answer": "Ammonia recovery tower"},
        {"question": "The temperature in the carbonating tower is lowered to:", "urdu_question": "کاربونیٹنگ ٹاور میں درجہ حرارت کو کم کر کے کتنا کیا جاتا ہے؟", "options": ["100°C", "50°C", "15°C", "0°C"], "answer": "15°C"},
        {"question": "What is used to prepare slaked lime (Ca(OH)₂) in the process?", "urdu_question": "اس عمل میں بجھا ہوا چونا (Ca(OH)₂) تیار کرنے کے لیے کیا استعمال ہوتا ہے؟", "options": ["Limestone (CaCO₃)", "Quick lime (CaO)", "Sodium carbonate (Na₂CO₃)", "Ammonia (NH₃)"], "answer": "Quick lime (CaO)"},
        {"question": "Why is Solvay's process considered pollution-free?", "urdu_question": "سالوے کے عمل کو آلودگی سے پاک کیوں سمجھا جاتا ہے؟", "options": ["It uses cheap raw materials", "The only waste is calcium chloride solution", "It produces pure sodium carbonate", "It consumes less fuel"], "answer": "The only waste is calcium chloride solution"},

        // Urea Manufacturing Section
        {"question": "Urea is what type of fertilizer?", "urdu_question": "یوریا کس قسم کی کھاد ہے؟", "options": ["Phosphatic", "Potassic", "Nitrogenous", "Mixed"], "answer": "Nitrogenous"},
        {"question": "What is the approximate percentage of nitrogen in urea?", "urdu_question": "یوریا میں نائٹروجن کا تقریباً کتنا فیصد ہوتا ہے؟", "options": ["25.5%", "35.2%", "46.6%", "60.1%"], "answer": "46.6%"},
        {"question": "What are the two main raw materials for the manufacturing of urea?", "urdu_question": "یوریا کی تیاری کے لیے دو اہم خام مال کون سے ہیں؟", "options": ["Nitrogen and Hydrogen", "Ammonia and Carbon dioxide", "Methane and Steam", "Salt and Water"], "answer": "Ammonia and Carbon dioxide"},
        {"question": "Ammonia for urea manufacturing is prepared by which process?", "urdu_question": "یوریا کی تیاری کے لیے امونیا کس عمل سے تیار کی جاتی ہے؟", "options": ["Solvay's process", "Haber's process", "Contact process", "Bessemerization"], "answer": "Haber's process"},
        {"question": "The reaction of ammonia and carbon dioxide under high pressure first forms:", "urdu_question": "زیادہ دباؤ کے تحت امونیا اور کاربن ڈائی آکسائیڈ کا رد عمل پہلے کیا بناتا ہے؟", "options": ["Urea", "Ammonium nitrate", "Ammonium carbamate", "Nitric acid"], "answer": "Ammonium carbamate"},
        {"question": "How is urea formed from ammonium carbamate?", "urdu_question": "امونیم کاربامیٹ سے یوریا کیسے بنتی ہے؟", "options": ["By cooling it", "By adding water (hydration)", "By evaporating with steam (dehydration)", "By mixing with acid"], "answer": "By evaporating with steam (dehydration)"},
        {"question": "What is the final stage in urea manufacturing where liquid urea is converted to granules?", "urdu_question": "یوریا کی تیاری کا آخری مرحلہ کیا ہے جہاں مائع یوریا کو دانوں میں تبدیل کیا جاتا ہے؟", "options": ["Reaction", "Formation", "Filtration", "Granulation"], "answer": "Granulation"},
        {"question": "About what percentage of urea produced is used as fertilizer?", "urdu_question": "پیدا ہونے والی یوریا کا تقریباً کتنا فیصد کھاد کے طور پر استعمال ہوتا ہے؟", "options": ["50%", "70%", "90%", "100%"], "answer": "90%"},
        {"question": "Why does urea storage require better packing?", "urdu_question": "یوریا کو ذخیرہ کرنے کے لیے بہتر پیکنگ کی ضرورت کیوں ہوتی ہے؟", "options": ["It is toxic", "It is explosive", "It is very soluble and hygroscopic", "It is a gas"], "answer": "It is very soluble and hygroscopic"},
        {"question": "What is another use of urea besides being a fertilizer?", "urdu_question": "کھاد ہونے کے علاوہ یوریا کا دوسرا استعمال کیا ہے؟", "options": ["As a cleaning agent", "To make explosives", "As a building material", "To purify water"], "answer": "To make explosives"},
        
        // Petroleum Industry Section
        {"question": "What does the term 'Petroleum' mean?", "urdu_question": "پیٹرولیم' کی اصطلاح کا کیا مطلب ہے؟", "options": ["Black Gold", "Rock Oil", "Liquid Fuel", "Natural Gas"], "answer": "Rock Oil"},
        {"question": "Petroleum is a complex mixture mainly of what compounds?", "urdu_question": "پیٹرولیم بنیادی طور پر کن مرکبات کا ایک پیچیدہ مرکب ہے؟", "options": ["Alcohols", "Acids", "Hydrocarbons", "Esters"], "answer": "Hydrocarbons"},
        {"question": "The process of separating crude oil into various useful fractions is called:", "urdu_question": "خام تیل کو مختلف مفید حصوں میں الگ کرنے کا عمل کیا کہلاتا ہے؟", "options": ["Cracking", "Polymerization", "Fractional distillation", "Neutralization"], "answer": "Fractional distillation"},
        {"question": "Fractional distillation is based on the separation of substances depending upon their:", "urdu_question": "فریکشنل ڈسٹیلیشن مادوں کو ان کی کس بنیاد پر الگ کرنے پر مبنی ہے؟", "options": ["Density", "Solubility", "Boiling points", "Color"], "answer": "Boiling points"},
        {"question": "Which fraction of petroleum is used as a fuel in motor cycles and cars?", "urdu_question": "پیٹرولیم کا کون سا حصہ موٹر سائیکلوں اور کاروں میں ایندھن کے طور پر استعمال ہوتا ہے؟", "options": ["Kerosene oil", "Diesel oil", "Gasoline or Petrol", "Fuel oil"], "answer": "Gasoline or Petrol"},
        {"question": "The petroleum fraction with the lowest boiling range (up to 25°C) is:", "urdu_question": "پیٹرولیم کا سب سے کم ابلنے کی حد (25°C تک) والا حصہ کون سا ہے؟", "options": ["Petroleum Gas", "Petroleum Ether", "Kerosene", "Diesel Oil"], "answer": "Petroleum Gas"},
        {"question": "Which petroleum fraction is used as jet fuel?", "urdu_question": "کون سا پیٹرولیم فریکشن جیٹ فیول کے طور پر استعمال ہوتا ہے؟", "options": ["Gasoline", "Kerosene oil", "Diesel oil", "Fuel oil"], "answer": "Kerosene oil"},
        {"question": "The residual oil from fractional distillation can be used to produce:", "urdu_question": "فریکشنل ڈسٹیلیشن سے بچ جانے والے تیل سے کیا پیدا کیا جا سکتا ہے؟", "options": ["Petrol", "LPG", "Lubricants and asphalt", "Kerosene"], "answer": "Lubricants and asphalt"},
        {"question": "Diesel oil is a fraction with carbon atoms ranging from:", "urdu_question": "ڈیزل آئل ایک فریکشن ہے جس میں کاربن ایٹم کی حد کیا ہوتی ہے؟", "options": ["C₁ to C₄", "C₅ to C₇", "C₇ to C₁₀", "C₁₃ to C₁₅"], "answer": "C₁₃ to C₁₅"},
        {"question": "Which of these is NOT a fraction obtained directly from the fractional distillation of crude oil?", "urdu_question": "ان میں سے کون سا حصہ خام تیل کی فریکشنل ڈسٹیلیشن سے براہ راست حاصل نہیں ہوتا؟", "options": ["Gasoline", "Diesel oil", "Kerosene oil", "Plastics"], "answer": "Plastics"},

        // Miscellaneous and Review Questions
        {"question": "Gravity separation is based on differences in what property?", "urdu_question": "گریویٹی سیپریشن کس خاصیت میں فرق پر مبنی ہے؟", "options": ["Color", "Magnetic property", "Densities", "Solubility"], "answer": "Densities"},
        {"question": "Which compound is represented by the formula Na₂CO₃?", "urdu_question": "فارمولا Na₂CO₃ سے کون سا مرکب ظاہر ہوتا ہے؟", "options": ["Baking Soda", "Washing Soda", "Common Salt", "Caustic Soda"], "answer": "Washing Soda"},
        {"question": "The process of heating molten matte with sand and a blast of hot air is called:", "urdu_question": "پگھلے ہوئے میٹ کو ریت اور گرم ہوا کے جھونکے کے ساتھ گرم کرنے کا عمل کیا کہلاتا ہے؟", "options": ["Roasting", "Smelting", "Bessemerization", "Refining"], "answer": "Bessemerization"},
        {"question": "Anode mud formed during electrolytic refining of copper may contain:", "urdu_question": "تانبے کی الیکٹرولائٹک ریفائننگ کے دوران بننے والے اینوڈ مڈ میں کیا ہو سکتا ہے؟", "options": ["Zinc and Iron", "Gold and Silver", "Sodium and Potassium", "Lead and Tin"], "answer": "Gold and Silver"},
        {"question": "What is the primary component of LPG (Liquefied Petroleum Gas)?", "urdu_question": "ایل پی جی (لیکویفائیڈ پیٹرولیم گیس) کا بنیادی جزو کیا ہے؟", "options": ["Methane", "Propane and Butane", "Kerosene", "Gasoline"], "answer": "Propane and Butane"},
        {"question": "What is the common name for CaCO₃?", "urdu_question": "CaCO₃ کا عام نام کیا ہے؟", "options": ["Quick Lime", "Slaked Lime", "Limestone", "Washing Soda"], "answer": "Limestone"},
        {"question": "Which fertilizer has the highest nitrogen percentage?", "urdu_question": "کس کھاد میں نائٹروجن کا فیصد سب سے زیادہ ہوتا ہے؟", "options": ["Ammonium Nitrate", "Urea", "Potassium Nitrate", "Ammonium Sulphate"], "answer": "Urea"},
        {"question": "In the froth flotation process, ore particles are preferentially wetted by:", "urdu_question": "فروتھ فلوٹیشن کے عمل میں، کچ دھات کے ذرات ترجیحی طور پر کس سے گیلے ہوتے ہیں؟", "options": ["Water", "Oil", "Acid", "Air"], "answer": "Oil"},
        {"question": "Petroleum Ether fraction has a boiling range of:", "urdu_question": "پیٹرولیم ایتھر فریکشن کی ابلنے کی حد کیا ہے؟", "options": ["up to 25°C", "30 to 80°C", "80 to 170°C", "170 to 250°C"], "answer": "30 to 80°C"},
        {"question": "The reaction 2FeS + 3O₂ → 2FeO + 2SO₂ is an example of:", "urdu_question": "رد عمل 2FeS + 3O₂ → 2FeO + 2SO₂ کس کی مثال ہے؟", "options": ["Smelting", "Roasting", "Calcination", "Refining"], "answer": "Roasting"},
        {"question": "The substance FeSiO₃ formed during smelting is called:", "urdu_question": "سمیلٹنگ کے دوران بننے والے مادے FeSiO₃ کو کیا کہتے ہیں؟", "options": ["Flux", "Matte", "Slag", "Ore"], "answer": "Slag"},
        {"question": "The main purpose of fertilizers is to enhance the:", "urdu_question": "کھاد کا بنیادی مقصد کیا بڑھانا ہے؟", "options": ["Taste of crops", "Color of flowers", "Productivity of crops", "Size of farms"], "answer": "Productivity of crops"},
        {"question": "Which fraction is used for dry cleaning purposes?", "urdu_question": "خشک صفائی کے مقاصد کے لیے کون سا فریکشن استعمال ہوتا ہے؟", "options": ["Kerosene Oil", "Petroleum Ether", "Diesel Oil", "Fuel Oil"], "answer": "Petroleum Ether"},
        {"question": "During the formation of urea, what does ammonium carbamate dehydrate into?", "urdu_question": "یوریا کی تشکیل کے دوران، امونیم کاربامیٹ ڈی ہائیڈریٹ ہو کر کیا بناتا ہے؟", "options": ["Ammonia and CO₂", "Urea and Water", "Nitrogen and Water", "Urea only"], "answer": "Urea and Water"},
        {"question": "The process of removing earthly impurities from an ore is broadly termed as:", "urdu_question": "کچ دھات سے زمینی ناخالصیاں دور کرنے کے عمل کو وسیع طور پر کیا کہا جاتا ہے؟", "options": ["Refining", "Extraction", "Smelting", "Concentration"], "answer": "Concentration"},
        {"question": "Which is used to manufacture fertilizers, carbon black, and hydrogen gas?", "urdu_question": "کھاد، کاربن بلیک، اور ہائیڈروجن گیس تیار کرنے کے لیے کیا استعمال ہوتا ہے؟", "options": ["Petroleum Gas", "Diesel Oil", "Gasoline", "Kerosene"], "answer": "Petroleum Gas"},
        {"question": "What is the formula for chalcopyrite, an ore of copper?", "urdu_question": "تانبے کی کچ دھات، چالکوپائرائٹ کا فارمولا کیا ہے؟", "options": ["Cu₂S", "Cu₂O", "CuFeS₂", "CuCO₃"], "answer": "CuFeS₂"},
        {"question": "In Solvay's process, quick lime (CaO) is used to prepare:", "urdu_question": "سالوے کے عمل میں، ان بجھا چونا (CaO) کیا تیار کرنے کے لیے استعمال ہوتا ہے؟", "options": ["Ammonia", "Carbon Dioxide", "Slaked Lime", "Brine"], "answer": "Slaked Lime"},
        {"question": "The refining of crude oil takes place in:", "urdu_question": "خام تیل کی صفائی کہاں ہوتی ہے؟", "options": ["Mines", "Blast furnaces", "Refineries", "Converters"], "answer": "Refineries"},
        {"question": "Blister copper is about how much pure?", "urdu_question": "فولادی تانبا تقریباً کتنا خالص ہوتا ہے؟", "options": ["100%", "98%", "90%", "75%"], "answer": "98%"}
    ];


    // --- Variables de Estado ---
    let userName = "";
    let phoneNumber = "";
    let currentQuestions = [];
    let currentQuestionIndex = 0;
    let score = 0;
    let correctAnswersCount = 0;
    let incorrectAnswersCount = 0;
    const pointsPerQuestion = 5;
    let totalPossibleScore = 0;
    let timerId = null;

    // --- Referencias a Elementos del DOM ---
    const loginScreen = document.querySelector("#login-screen");
    const quizScreen = document.querySelector("#quiz-screen");
    const nameEntry = document.querySelector("#name-entry");
    const phoneEntry = document.querySelector("#phone-entry");
    const startQuizBtn = document.querySelector("#start-quiz-btn");

    const welcomeMessage = document.querySelector("#welcome-message");
    const progressLabel = document.querySelector("#progress-label");
    const scoreLabel = document.querySelector("#score-label");
    const questionEng = document.querySelector("#question-eng");
    const questionUrdu = document.querySelector("#question-urdu");
    const optionsContainer = document.querySelector("#options-container");
    const optionButtons = optionsContainer.querySelectorAll(".option-btn");
    const feedbackLabel = document.querySelector("#feedback-label");

    const resultsModal = document.querySelector("#results-modal");
    const resultsTitle = document.querySelector("#results-title");
    const resultsText = document.querySelector("#results-text");
    const restartQuizBtn = document.querySelector("#restart-quiz-btn");
    
    const recordModal = document.querySelector("#record-modal");
    const viewRecordBtn = document.querySelector("#view-record-btn");
    const closeRecordModalBtn = document.querySelector("#close-record-modal");
    const printRecordBtn = document.querySelector("#print-record-btn");

    // --- Funciones ---
    function shuffleArray(array) {
        for (let i = array.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]];
        }
    }

    function startQuiz() {
        userName = nameEntry.value.trim();
        phoneNumber = phoneEntry.value.trim();

        if (!userName || !phoneNumber) {
            alert("Please enter both your name and phone number.");
            return;
        }
        
        currentQuestionIndex = 0;
        score = 0;
        correctAnswersCount = 0;
        incorrectAnswersCount = 0;
        
        let allQuestions = [...questions_data];
        shuffleArray(allQuestions);
        currentQuestions = allQuestions.slice(0, 60);
        totalPossibleScore = currentQuestions.length * pointsPerQuestion;

        welcomeMessage.textContent = `Welcome, ${userName}!`;
        loginScreen.classList.add("hidden");
        quizScreen.classList.remove("hidden");

        displayQuestion();
    }
    
    function displayQuestion() {
        clearTimeout(timerId);
        feedbackLabel.textContent = "";
        optionButtons.forEach(btn => {
            btn.disabled = false;
            btn.className = "option-btn";
        });
        
        if (currentQuestionIndex < currentQuestions.length) {
            const qData = currentQuestions[currentQuestionIndex];
            
            progressLabel.textContent = `Question: ${currentQuestionIndex + 1} / ${currentQuestions.length}`;
            scoreLabel.textContent = `Score: ${score}`;
            questionEng.textContent = qData.question;
            questionUrdu.textContent = qData.urdu_question;

            let options = [...qData.options];
            shuffleArray(options);

            optionButtons.forEach((button, index) => {
                button.textContent = options[index];
            });
        } else {
            showFinalResults();
        }
    }
    
    function checkAnswer(selectedButton) {
        optionButtons.forEach(btn => btn.disabled = true);
        
        const selectedAnswer = selectedButton.textContent;
        const correctAnswer = currentQuestions[currentQuestionIndex].answer;
        
        if (selectedAnswer === correctAnswer) {
            score += pointsPerQuestion;
            correctAnswersCount++;
            selectedButton.classList.add("correct");
            feedbackLabel.textContent = "Correct!";
            feedbackLabel.classList.add("correct");
        } else {
            incorrectAnswersCount++;
            selectedButton.classList.add("wrong");
            feedbackLabel.textContent = `Wrong! The correct answer was: ${correctAnswer}`;
            feedbackLabel.classList.add("wrong");
            
            optionButtons.forEach(btn => {
                if (btn.textContent === correctAnswer) {
                    btn.classList.add("correct");
                }
            });
        }

        scoreLabel.textContent = `Score: ${score}`;
        
        timerId = setTimeout(nextQuestion, 4000);
    }

    function nextQuestion() {
        currentQuestionIndex++;
        displayQuestion();
    }
    
    function showFinalResults() {
        const percentageScore = totalPossibleScore > 0 ? (score / totalPossibleScore) * 100 : 0;
        
        resultsTitle.textContent = `Quiz Complete, ${userName}!`;
        resultsText.innerHTML = `
            Your Final Score: ${score} / ${totalPossibleScore}<br>
            Percentage Score: ${percentageScore.toFixed(2)}%<br>
            تمام سوالات مکمل ہو چکے ہیں! آپ کا ریکارڈ محفوظ کر لیا گیا ہے۔
        `;
        resultsModal.classList.remove("hidden");
    }

    function showRecordWindow() {
        const percentageScore = totalPossibleScore > 0 ? (score / totalPossibleScore) * 100 : 0;
        document.querySelector("#record-name").textContent = `Player Name: ${userName}`;
        document.querySelector("#record-phone").textContent = `Phone Number: ${phoneNumber}`;
        document.querySelector("#record-attempted").textContent = `Questions Attempted: ${currentQuestionIndex}`;
        document.querySelector("#record-correct").textContent = `Correct Answers: ${correctAnswersCount}`;
        document.querySelector("#record-incorrect").textContent = `Incorrect Answers: ${incorrectAnswersCount}`;
        document.querySelector("#record-score").textContent = `Current Score: ${score} / ${totalPossibleScore}`;
        document.querySelector("#record-percentage").textContent = `Percentage Score: ${percentageScore.toFixed(2)}%`;

        recordModal.classList.remove("hidden");
    }

    function printRecord() {
        const percentage = totalPossibleScore > 0 ? (score / totalPossibleScore) * 100 : 0;
        const fileContent = `
--- Player Quiz Record ---
Player Name: ${userName}
Phone Number: ${phoneNumber}
Questions Attempted: ${currentQuestionIndex}
Correct Answers: ${correctAnswersCount}
Incorrect Answers: ${incorrectAnswersCount}
Current Score: ${score} / ${totalPossibleScore}
Percentage Score: ${percentage.toFixed(2)}%
--------------------------
        `;
        
        const blob = new Blob([fileContent], { type: 'text/plain;charset=utf-8' });
        const link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.download = 'player_record.txt';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(link.href);
        alert("Player record saved to 'player_record.txt'. You can now open this file and print it.");
    }

    function returnToLogin() {
        resultsModal.classList.add("hidden");
        quizScreen.classList.add("hidden");
        loginScreen.classList.remove("hidden");

        nameEntry.value = "";
        phoneEntry.value = "";
    }

    // --- Asignación de Eventos ---
    startQuizBtn.addEventListener("click", startQuiz);
    restartQuizBtn.addEventListener("click", returnToLogin);
    viewRecordBtn.addEventListener("click", showRecordWindow);
    closeRecordModalBtn.addEventListener("click", () => recordModal.classList.add("hidden"));
    printRecordBtn.addEventListener("click", printRecord);

    // Asignación de evento para los botones de opción
    optionsContainer.addEventListener("click", (event) => {
        if (event.target.matches(".option-btn") && !event.target.disabled) {
            checkAnswer(event.target);
        }
    });
});