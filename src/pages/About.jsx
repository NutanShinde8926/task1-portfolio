const About =()=>{
    const skills = ['HTML', 'CSS', 'JavaScript', 'React', 'Bootstrap', 'Java', 'Git & GitHub'];
    return(
        <div className="about">
      <h1>About Me</h1>
      <p>I am a B.Sc. Computer Science student from Pune. I am learning Java Full Stack Development at IT Vedant.</p>

      <h2>Education</h2>
      <p>B.Sc. Computer Science (2026)</p>
      <p>S. M. Joshi College, Savitribai Phule Pune University</p>

      <h2>Skills</h2>
      <div className="skills">
        {skills.map((skill) => (
          <span key={skill}>{skill}</span>
        ))}
      </div>
    </div>
    );
};
export default About;
