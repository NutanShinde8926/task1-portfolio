const Projects =()=>{
    const projects = [
    {
      title: 'ShopKart',
      text: 'A shopping website that shows products from an API.',
      tech: 'React, CSS'
    },
    {
      title: 'ChaloChale',
      text: 'A travel website with destinations and packages.',
      tech: 'HTML, Bootstrap'
    },
    {
      title: 'Civora',
      text: 'A smart city dashboard where citizens can report issues.',
      tech: 'HTML, Bootstrap'
    }
  ]
    return(
         <div className="projects">
      <h1>My Projects</h1>
      <div className="cards">
        {projects.map((project) => (
          <div className="card" key={project.title}>
            <h3>{project.title}</h3>
            <p>{project.text}</p>
            <small>{project.tech}</small>
          </div>
        ))}
      </div>
      <a href="https://github.com/NutanShinde8926" target="_blank" className="github">
        See my GitHub
      </a>
    </div>
    );
};
export default Projects;
