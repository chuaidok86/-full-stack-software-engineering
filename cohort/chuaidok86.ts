interface CohortMember {
    name: string;
    location: string;
    goals: string[];
    githubUrl?: string;
}

const members: CohortMember = {
    name: "chuidok kangach chuidok",
    location: "kakuma 1 zone 1 block 8, youth innovation for development hub",
    goals: [
        "Become a skill full-stack developer",
        "Learn how to build and deploy web applications",
        "Contribute to open source projects",
        "Collaborate with other developers on projects",
        "Use technology to solve real-world problems",
    ],
    githubUrl: "https://github.com/chuaidok86"
};

function introduce(member: CohortMember): string {
     return `Hi, my name is ${member.name}, I'm from ${member.location}, and my goals are to ${member.goals.join(", ")}. My GitHub profile is ${member.githubUrl ?? "not provided"}.`;
}
console.log(introduce(members));