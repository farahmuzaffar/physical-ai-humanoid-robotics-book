# Assessments

This course employs a project-based assessment strategy designed to evaluate students' understanding of theoretical concepts and their ability to apply them in practical robotics scenarios. Each assessment builds upon the knowledge and skills acquired in previous modules, culminating in a comprehensive capstone project.

## 1. ROS 2 Project (25% of final grade)

*   **Description**: Students will develop a ROS 2 package to control a simulated robot (e.g., a differential drive robot or a simple manipulator). This project will require the implementation of publisher-subscriber nodes, service client-server pairs, and an action client-server for a basic task (e.g., navigating to a goal or performing a simple pick-and-place). Emphasis will be placed on code quality, ROS 2 best practices, and effective use of ROS 2 tools.
*   **Learning Outcomes Assessed**: ROS 2 mastery, understanding of distributed systems, basic robot control.
*   **Deliverables**: ROS 2 package with source code, launch files, documentation, and a short video demonstration of the robot performing the task in simulation.

## 2. Gazebo Simulation Project (25% of final grade)

*   **Description**: Building upon the ROS 2 project, students will enhance their simulated robot within Gazebo (or Unity, if preferred) by adding realistic sensors (e.g., LiDAR, camera, IMU). The project involves creating a custom environment and developing a ROS 2-based control loop that utilizes sensor data for a more complex task, such as wall following, object avoidance, or basic mapping.
*   **Learning Outcomes Assessed**: Robotics simulation, sensor integration, control algorithms, environmental modeling.
*   **Deliverables**: Gazebo/Unity world files, updated ROS 2 package, and a report detailing the simulation setup, control strategy, and experimental results.

## 3. NVIDIA Isaac Sim Perception & Navigation Task (25% of final grade)

*   **Description**: Students will use NVIDIA Isaac Sim to implement a perception and navigation pipeline for a simulated robot. This project will involve configuring high-fidelity sensors, implementing either a VSLAM (Visual SLAM) solution or a basic object detection model, and integrating it with the ROS 2 Nav2 stack to perform autonomous navigation to a target location while avoiding obstacles in a complex Isaac Sim environment.
*   **Learning Outcomes Assessed**: Advanced simulation, AI perception, autonomous navigation, Isaac Sim proficiency.
*   **Deliverables**: Isaac Sim project files, ROS 2 packages for perception/navigation, a presentation demonstrating the pipeline, and a technical write-up.

## 4. Capstone Project: Autonomous Humanoid Robotics (25% of final grade)

*   **Description**: The capstone project is the culmination of the course, where students design and implement an autonomous humanoid (or humanoid-like) robot system that integrates concepts from all modules. The project will involve using VLA models to interpret high-level natural language commands, plan and execute actions in a simulated (or optionally physical) environment, and perform tasks involving navigation, perception, and manipulation of objects. Students will demonstrate their understanding of embodied intelligence through a complete system integration.
*   **Learning Outcomes Assessed**: Integration of VLA, ROS 2, simulation, perception, and manipulation; system design; problem-solving; teamwork.
*   **Deliverables**: Full project source code, a comprehensive project report, a live demonstration (simulated or physical), and a final presentation.
