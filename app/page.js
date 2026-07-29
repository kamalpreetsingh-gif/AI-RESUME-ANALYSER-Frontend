"use client";

import { useRef, useState } from "react";

export default function Home() {

  const fileInput = useRef(null);

  const [resume, setResume] = useState(null);
  const [jobDescription, setJobDescription] = useState("");

  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(false);



  const handleAnalyze = async () => {


    if (!resume) {

      alert("Please upload your resume.");

      return;

    }



    if (!jobDescription.trim()) {

      alert("Please enter the job description.");

      return;

    }



    setLoading(true);



    try {


      const formData = new FormData();


      formData.append(
        "resume",
        resume
      );


      formData.append(
        "job_description",
        jobDescription
      );



      const response = await fetch(

        "http://127.0.0.1:8000/api/analyze/",

        {
          method:"POST",
          body:formData,
        }

      );



      const data = await response.json();



      if(!response.ok){

        throw new Error(
          data.message || "Analysis Failed"
        );

      }





      setAnalysis({

        atsScore:
        data.analysis.ats_score,


        skillMatch:
        `${data.analysis.match_percentage}%`,


        matchedSkills:
        data.analysis.matched_skills || [],


        missingSkills:
        data.analysis.missing_skills || [],


        strengths:
        data.analysis.strengths || [],


        weaknesses:
        data.analysis.weaknesses || [],


        suggestions:
        data.analysis.suggestions || [],


        summary:
        data.analysis.summary || ""

      });



    }

    catch(error){

      console.log(error);

      alert(error.message);

    }


    finally{

      setLoading(false);

    }


  };





  return (

    <main className="container">


      <div className="card">



        {/* HEADER */}


        <div className="header">


          <h1>
            🤖 AI Resume Analyzer
          </h1>


          <p className="subtitle">

            AI-powered resume intelligence and ATS evaluation.

          </p>


          <div className="header-tags">

            <span>
              ✨ Analyze
            </span>

            <span>
              📊 Evaluate
            </span>

            <span>
              🚀 Improve
            </span>

          </div>


        </div>






        {/* INPUT SECTION */}



        <div className="content">



          <div className="left-panel">


            <label className="section-title">

              📄 Resume

            </label>



            <div

              className="upload-box"

              onClick={() =>
                fileInput.current.click()
              }

            >



              {!resume ? (

                <>


                  <div className="upload-icon">

                    ☁️

                  </div>



                  <h3>

                    Upload Resume

                  </h3>



                  <p>

                    PDF • DOC • DOCX

                  </p>



                  <button

                    type="button"

                    className="browse-btn"

                  >

                    Browse Resume

                  </button>


                </>


              ) : (


                <>


                  <div className="success-icon">

                    ✅

                  </div>



                  <h3>

                    {resume.name}

                  </h3>



                  <p>

                    Uploaded Successfully

                  </p>



                  <button

                    type="button"

                    className="browse-btn"

                  >

                    Change Resume

                  </button>


                </>


              )}





              <input

                hidden

                ref={fileInput}

                type="file"

                accept=".pdf,.doc,.docx"

                onChange={(e)=>

                  setResume(
                    e.target.files[0]
                  )

                }

              />



            </div>


          </div>

                    <div className="right-panel">


            <label className="section-title">

              💼 Job Description

            </label>




            <textarea

              placeholder="Paste job description here..."

              value={jobDescription}

              onChange={(e)=>

                setJobDescription(
                  e.target.value
                )

              }

            />


          </div>



        </div>







        {/* ANALYZE BUTTON */}



        <button

          className="analyze-btn"

          onClick={handleAnalyze}

          disabled={loading}

        >

          {

            loading

            ?

            "🤖 AI is Analyzing..."

            :

            "🚀 Analyze Resume"

          }


        </button>






        {/* LOADING SECTION */}



        {loading && (

<div className="ai-loader">


<div className="ai-loader-header">

<div className="ai-icon">
🤖
</div>


<div>

<h3>
AI Resume Analysis
</h3>

<p>
Processing your resume with AI...
</p>

</div>


</div>




<div className="loader-progress">

<div className="loader-bar"></div>

</div>





<div className="loader-steps">


<div className="step completed">
<span>✓</span>
Reading resume
</div>


<div className="step completed">
<span>✓</span>
Extracting skills
</div>



<div className="step active">
<span>⚡</span>
Matching job requirements
</div>



<div className="step">
<span>○</span>
Generating recommendations
</div>



</div>


</div>

)}







        {/* REPORT SECTION */}



        {analysis && (


          <div className="report-container">





            <div className="report-header">



              <div>



                <h2>

                  📊 Resume Analysis Report

                </h2>



                <p>

                  AI-powered ATS evaluation completed successfully.

                </p>




                <div className="resume-file">

                  📄 {resume?.name}

                </div>





                {/* OVERVIEW CARD */}



                <div className="overview-card">



                  <div className="overview-item">


                    <span>
                      🎯
                    </span>


                    <div>

                      <small>
                        Job Match
                      </small>


                      <strong>
                        {analysis.skillMatch}
                      </strong>

                    </div>


                  </div>






                  <div className="overview-item">


                    <span>
                      ✅
                    </span>


                    <div>

                      <small>
                        Matched Skills
                      </small>


                      <strong>
                        {analysis.matchedSkills.length}
                      </strong>

                    </div>


                  </div>






                  <div className="overview-item">


                    <span>
                      ❌
                    </span>


                    <div>

                      <small>
                        Missing Skills
                      </small>


                      <strong>
                        {analysis.missingSkills.length}
                      </strong>

                    </div>


                  </div>



                </div>





              </div>









              {/* SCORE CARD */}



              <div className="score-card">


                <div className="score-title">

                  ATS Score

                </div>



                <div className="score-number">

                  {analysis.atsScore}%

                </div>




                <div className="progress">


                  <div

                    className="progress-fill"

                    style={{

                      width:
                      `${analysis.atsScore}%`

                    }}

                  />

                </div>




                <div className="score-status">


                  {

                    analysis.atsScore < 50

                    ?

                    "⚠ Needs Improvement"


                    :

                    analysis.atsScore < 75

                    ?

                    "🟡 Good Resume"


                    :

                    "🟢 Excellent Resume"


                  }


                </div>



              </div>





            </div>








            {/* AI SUMMARY */}



            <div className="report-box">


              <h3>

                🤖 AI Summary

              </h3>



              <p>

                {analysis.summary}

              </p>



            </div>







            {/* SKILLS SECTION */}



            <div className="skills-grid">



              <div className="report-box">


                <h3>

                  ✅ Matched Skills

                </h3>



                <div className="skill-container">



                  {

                    analysis.matchedSkills.map(

                      (skill)=>(


                        <span

                          key={skill}

                          className="skill-chip matched"

                        >

                          {skill}

                        </span>


                      )

                    )

                  }



                </div>


              </div>







              <div className="report-box">


                <h3>

                  ❌ Missing Skills

                </h3>



                <div className="skill-container">


                  {

                    analysis.missingSkills.map(

                      (skill)=>(


                        <span

                          key={skill}

                          className="skill-chip missing"

                        >

                          {skill}

                        </span>


                      )

                    )

                  }


                </div>


              </div>





            </div>

                        {/* STRENGTHS */}


            <div className="report-box strengths-box">


              <h3>

                💪 Resume Strengths

              </h3>



              <ul>


                {

                  analysis.strengths.map(

                    (item)=>(


                      <li key={item}>

                        {item}

                      </li>


                    )

                  )

                }


              </ul>



            </div>







            {/* WEAKNESSES */}



            <div className="report-box weakness-box">


              <h3>

                ⚠️ Improvement Areas

              </h3>



              <ul>


                {

                  analysis.weaknesses.map(

                    (item)=>(


                      <li key={item}>

                        {item}

                      </li>


                    )

                  )

                }


              </ul>



            </div>








            {/* SUGGESTIONS */}



            <div className="report-box suggestion-box">


              <h3>

                💡 AI Recommendations

              </h3>



              <ul>


                {

                  analysis.suggestions.map(

                    (item)=>(


                      <li key={item}>

                        {item}

                      </li>


                    )

                  )

                }


              </ul>



            </div>







            {/* RESET BUTTON */}



            <button

              className="reset-btn"

              onClick={() => {

                setAnalysis(null);

                setResume(null);

                setJobDescription("");

              }}

            >

              🔄 Analyze Another Resume

            </button>





          </div>


        )}





      </div>


    </main>


  );


}