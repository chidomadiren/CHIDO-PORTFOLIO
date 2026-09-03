function ProjectCard({ title, description, image, github, demo, video }) {
  return (
    <div className="bg-gray-900 rounded-xl overflow-hidden shadow-lg border border-blue-500 hover:scale-105 transition duration-300">

      {video ? (
        <video
          src={video}
          poster={image}
          controls
          className="w-full h-52 object-cover bg-black"
        />
      ) : (
        <img src={image} alt={title} className="w-full h-52 object-cover" />
      )}

      <div className="p-6">
        <h2 className="text-2xl font-bold text-blue-500 mb-3">
          {title}
        </h2>

        <p className="text-gray-300 mb-6">
          {description}
        </p>

        <div className="flex gap-4">
          <a
            href={github}
            target="_blank"
            rel="noreferrer"
            className="bg-blue-500 px-4 py-2 rounded hover:bg-blue-600"
          >
            GitHub
          </a>

          <a
            href={demo}
            target="_blank"
            rel="noreferrer"
            className="border border-blue-500 px-4 py-2 rounded hover:bg-blue-500"
          >
            Live Demo
          </a>
        </div>
      </div>
    </div>
  );
}

export default ProjectCard;