import { useState } from "react";

export default function AddSkill() {
  const [skillName, setSkillName] = useState("");
  const [level, setLevel] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const skillData = { skillName, level, description };
    console.log(skillData);

    setSkillName("");
    setLevel("");
    setDescription("");
  };

  return (
    <div>
      <h2>Add Skill</h2>

      <form onSubmit={handleSubmit}>
        <input
          placeholder="Skill name"
          value={skillName}
          onChange={(e) => setSkillName(e.target.value)}
          required
        />

        <select
          value={level}
          onChange={(e) => setLevel(e.target.value)}
          required
        >
          <option value="">Select level</option>
          <option>Beginner</option>
          <option>Intermediate</option>
          <option>Expert</option>
        </select>

        <textarea
          placeholder="Describe your skill"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />

        <button type="submit">Add Skill</button>
      </form>
    </div>
  );
}
