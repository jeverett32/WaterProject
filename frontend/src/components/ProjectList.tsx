import { useEffect, useState } from "react";
import type { Project } from "../types/Project";
import { useNavigate } from "react-router-dom";

function ProjectList({selectedCategories}: {selectedCategories: string[]}) {

    const [projects, setProjects] = useState<Project[]>([]);
    const [pageSize, setPageSize] = useState<number>(10);
    const [pageNumber, setPageNumber] = useState<number>(1);
    const [totalProjects, setTotalProjects] = useState<number>(0);
    const [totalPages, setTotalPages] = useState<number>(0);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchProjects = async () => {
            const categoryParams = selectedCategories.map(category => `projectTypes=${encodeURIComponent(category)}`).join('&');
            const response = await fetch(
                `https://localhost:5000/Water/AllProjects?pageSize=${pageSize}&pageNumber=${pageNumber}${selectedCategories.length > 0 ? `&${categoryParams}` : ''}`
            );
            const data = await response.json();
            setProjects(data.projects);
            setTotalProjects(data.totalNumProjects);
            setTotalPages(totalProjects > 0 ? Math.ceil(totalProjects / pageSize) : 0)
        };

        fetchProjects();
    }, [pageSize, pageNumber, totalProjects, selectedCategories]);

    return (
        <>
            {projects.map((project) => (
                <div id="projectCard" key={project.projectId} className="card">
                    <div className="card-body">
                        <h3 className="card-title">{project.projectName}</h3>
                        <ul className="list-unstyled">
                            <li>
                                <strong>Project Type:</strong> {project.projectType}
                            </li>
                            <li>
                                <strong>Regional Program:</strong> {project.projectRegionalProgram}
                            </li>
                            <li>
                                <strong>Impact:</strong> {project.projectImpact}
                            </li>
                            <li>
                                <strong>Phase:</strong> {project.projectPhase}
                            </li>
                            <li>
                                <strong>Functionality Status:</strong> {project.projectFunctionalityStatus}
                            </li>
                        </ul>

                        <button 
                            className="btn btn-success" 
                            onClick={()=> navigate(`/donate/${project.projectName}/${project.projectId}`)}
                        >Donate
                        </button>
                    </div>
                </div>
            ))}

            <button onClick={() => setPageNumber(pageNumber - 1)} disabled={pageNumber === 1}>
                Previous
            </button>
            <span> Page {pageNumber} of {totalPages} </span>
            <button onClick={() => setPageNumber(pageNumber + 1)} disabled={pageNumber === totalPages}>
                Next
            </button>

            <br />
            <label>
                Results per page:
                <select value={pageSize} onChange={(e) => setPageSize(Number(e.target.value))}>
                    <option value="5">5</option>
                    <option value="10">10</option>
                    <option value="20">20</option>
                </select>
            </label>
        </>
    );
}

export default ProjectList;