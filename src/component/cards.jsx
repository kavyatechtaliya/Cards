import "../index.css";

const data = [
  {
    skill: "JavaScript",
    level: "Advanced",
    color: "#f7df1e",
  },
  {
    skill: "Python",
    level: "Intermediate",
    color: "#306998",
  },
  {
    skill: "React",
    level: "Advanced",
    color: "#61dafb",
  },
  {
    skill: "Node.js",
    level: "Intermediate",
    color: "#68a063",
  },
  {
    skill: "CSS",
    level: "Advanced",
    color: "#264de4",
  },
  {
    skill: "SQL",
    level: "Beginner",
    color: "#f29111",
  },
];

function Cards() {
  const skillData = data;
  const data_len = skillData.length;
  return (
    <body>
      <div className="card">
        <img src="/girl_image.jpg" alt="" />
        <h1>Joans Zoho</h1>
        <h6>
          He is a confident and thoughtful individual, carrying himself with
          quiet strength and kindness. His presence is warm, and his actions
          reflect both determination and compassion.
        </h6>
        <ul className="skills">
          {skillData.map((skill) => (
            <Skills skillObj={skill} />
          ))}
        </ul>
      </div>
    </body>
  );
}

function Skills({ skillObj }) {
  return (
    <>
      <button className="skill-btn" style = {{color:skillObj.color}}>
        <p>{skillObj.skill}</p>
        <p>{skillObj.level}</p>
      </button>
    </>
  );
}
export default Cards;
