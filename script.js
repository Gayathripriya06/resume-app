// File name show pannum
document.getElementById('resumeFile').addEventListener('change', function() {
    const fileInput = this;
    const fileNameDisplay = document.getElementById('file-name');
    
    if (fileInput.files.length > 0) {
        const fileName = fileInput.files[0].name;
        fileNameDisplay.textContent = `Selected file: ${fileName} ✅`;
        fileNameDisplay.style.color = '#a5f3fc';
    } else {
        fileNameDisplay.textContent = 'No file selected';
        fileNameDisplay.style.color = '#e0e7ff';
    }
});

// Analyze button
document.getElementById('analyzeBtn').addEventListener('click', () => {
    const fileInput = document.getElementById('resumeFile');
    const file = fileInput.files[0];

    if (!file) {
        alert("Please select your resume file (.txt) first.");
        return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
        const content = e.target.result.toLowerCase().trim();
        analyzeResume(content);
    };
    reader.readAsText(file);
});

// Main analysis function
function analyzeResume(content) {
    const resultDiv = document.getElementById('result');
    const scoreDiv = document.getElementById('score');
    const msgDiv = document.getElementById('score-msg');
    const strengthsDiv = document.getElementById('strengths');
    const improvementsDiv = document.getElementById('improvements');

    strengthsDiv.innerHTML = '';
    improvementsDiv.innerHTML = '';

    // All checks
    const hasContact = content.includes('@') && (content.includes('phone') || content.includes('mobile') || content.includes('+91') || content.includes('linkedin') || content.includes('github'));
    const hasSummary = content.includes('summary') || content.includes('profile') || content.includes('objective') || content.includes('about me');
    const hasEducation = content.includes('education') || content.includes('degree') || content.includes('b.e') || content.includes('b.tech') || content.includes('m.e') || content.includes('college') || content.includes('university');
    const hasExperience = content.includes('experience') || content.includes('internship') || content.includes('project') || content.includes('worked') || content.includes('company') || content.includes('role');
    const hasSkills = content.includes('skills') || content.includes('technical skills') || content.includes('proficiencies') || content.includes('tools') || content.includes('technologies');
    const hasNumbers = /\d+%|\d+/.test(content) && /(increased|reduced|led|managed|developed|optimized|achieved|improved|handled|delivered)/.test(content);
    const hasActionVerbs = /(led|developed|designed|managed|created|implemented|optimized|improved|coordinated|built|analyzed|engineered)/i.test(content);
    const hasKeywords = /(python|java|sql|javascript|react|node|html|css|aws|git|agile|docker|angular|flutter|machine learning|data science)/.test(content);
    const hasPhoto = content.includes('photo') || content.includes('picture') || content.includes('image') || content.includes('profile pic') || content.includes('photograph');
    const isLongEnough = content.length > 900;

    let score = 0;
    const strengths = [];
    const improvements = [];

    // Strengths
    if (hasContact) { score += 12; strengths.push("Contact information is present and clear 📞 – recruiters can reach you easily."); }
    if (hasSummary) { score += 15; strengths.push("Professional summary/profile section exists ✍️ – strong first impression."); }
    if (hasEducation) { score += 12; strengths.push("Education section is included 🎓 – essential for freshers."); }
    if (hasExperience) { score += 18; strengths.push("Experience, internships, or projects are mentioned 💼 – shows real skills."); }
    if (hasSkills) { score += 12; strengths.push("Skills section is present 🛠️ – helps ATS and recruiters spot your abilities."); }
    if (hasNumbers) { score += 15; strengths.push("Quantifiable achievements with numbers 📊 – excellent for impact!"); }
    if (hasActionVerbs) { score += 10; strengths.push("Strong action verbs are used ⚡ – makes your contributions sound powerful."); }
    if (hasKeywords) { score += 10; strengths.push("Relevant technical keywords detected 🔍 – good for ATS matching."); }
    if (isLongEnough) { score += 6; strengths.push("Content length looks appropriate 📏 – detailed but concise."); }

    // Improvements – only if needed
    if (!hasContact) improvements.push("Add clear contact details (Email + Phone + LinkedIn/GitHub) at the top 📧 – this is a must-have.");
    if (!hasSummary) improvements.push("Add a short Professional Summary (3-5 lines) at the top 📝 – mention your key strengths and career goal.");
    if (!hasEducation) improvements.push("Include Education section with degree, college, year, CGPA (if good) 🎓 – very important for entry-level jobs.");
    if (!hasExperience) improvements.push("Add Projects or Internships section 💻 – describe what you did, technologies used, and results.");
    if (!hasSkills) improvements.push("Add a Skills section 🛠️ – list 8-12 relevant technical/soft skills.");
    if (!hasNumbers) improvements.push("Add numbers to your achievements 📈 – example: 'Developed app that reduced load time by 40%' instead of 'Developed app'.");
    if (!hasActionVerbs) improvements.push("Start bullet points with strong action verbs like Led, Developed, Optimized, Designed ⚡.");
    if (!hasKeywords) improvements.push("Include more job-relevant keywords (from the job description) 🔑 – helps pass ATS filters.");
    if (hasPhoto) improvements.push("Remove profile photo unless the job specifically requires it 🙅‍♀️ – most IT/software companies in India prefer text-only resumes.");
    if (!isLongEnough) improvements.push("Add more content/details – aim for a full 1-page resume with strong bullet points 📄.");

    if (improvements.length === 0) {
        improvements.push("Your resume looks very professional and well-structured! 🎉 Minimal changes needed – you're good to apply.");
    }

    // Display results
    strengths.forEach(s => {
        const li = document.createElement('li');
        li.innerHTML = s;
        strengthsDiv.appendChild(li);
    });

    improvements.forEach(i => {
        const li = document.createElement('li');
        li.innerHTML = i;
        improvementsDiv.appendChild(li);
    });

    score = Math.min(100, Math.round(score));

    let msg = score >= 80 ? "Strong professional resume! Ready for most IT roles in 2026 🔥" :
              score >= 60 ? "Good foundation – apply these targeted improvements 💪" :
              "Needs some updates – follow the specific suggestions 📈";

    scoreDiv.textContent = score;
    msgDiv.textContent = `${msg} (${score}/100)`;

    resultDiv.classList.remove('hidden');
}
