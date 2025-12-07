# Lab Architecture

This section describes the recommended lab architecture for the Physical AI & Humanoid Robotics course, facilitating a seamless development and experimentation environment for students. The architecture is designed to support both simulated and physical robotics platforms, emphasizing the simulation-to-real workflow.

## 1. Local Development Environment (Workstation-Based)

Each student or team will primarily work on a dedicated high-performance workstation as described in the [Hardware](#hardware--lab-architecture) section.

*   **Operating System**: Ubuntu 20.04 LTS or 22.04 LTS (recommended for ROS 2 and NVIDIA tools compatibility).
*   **Core Software**:
    *   **ROS 2**: Humble Hawksbill or Iron Irwini distribution.
    *   **Simulation**: Gazebo (Classic/Ignition), Unity Hub with Unity Robotics packages, NVIDIA Isaac Sim (installed via Omniverse Launcher).
    *   **Development Tools**: VS Code with Remote Development extensions (SSH, Containers), Docker, Git.
    *   **AI Frameworks**: TensorFlow/PyTorch (with GPU support).
*   **Networking**: Ensure proper network configuration for ROS 2 DDS communication (multicast enabled) and SSH access to remote systems (e.g., Jetson).

## 2. Robotics Lab Setup (Shared Resources)

For physical robot interaction, a dedicated lab space equipped with the following is recommended:

*   **Physical Robots**: Accessible robot platforms as described in the [Hardware](#hardware--lab-architecture) section. These could be shared among multiple teams.
*   **Jetson Edge Devices**: NVIDIA Jetson developer kits connected to physical robots, configured with ROS 2 and necessary drivers.
*   **Network Infrastructure**: High-speed Wi-Fi or wired Ethernet with dedicated subnets for robot communication, minimizing interference.
*   **Safety Measures**: Clear safety protocols, emergency stop buttons, and designated testing areas for physical robots.
*   **Monitoring**: Tools for monitoring robot status, sensor data, and control commands during physical experiments.

## 3. Simulation-to-Real Bridge

The lab architecture emphasizes a smooth transition from simulation to real hardware.

*   **Consistent ROS 2 Interfaces**: All robot control interfaces (topics, services, actions) should be identical between simulated and physical robots.
*   **Sensor Data Abstraction**: Use ROS 2 to abstract sensor drivers, allowing code developed with simulated sensor data to run directly with physical sensor data (with minimal configuration changes).
*   **Parameter Tuning**: Provide guidelines and tools for tuning control parameters when transferring from simulation to reality to account for the reality gap.
*   **Containerization**: Utilize Docker containers for development and deployment to ensure consistent environments across workstations, Jetsons, and potentially cloud instances.

## 4. Cloud Integration (Optional)

For large-scale simulations or training requiring more resources than local workstations can provide, cloud platforms can be integrated.

*   **Virtual Machines**: Cloud VMs with powerful GPUs (AWS g5/g6, Azure N-series) accessible via SSH or remote desktop.
*   **Managed Simulation Services**: Explore cloud-native robotics simulation platforms like AWS RoboMaker or NVIDIA Omniverse Cloud (if available).
*   **Data Transfer**: Establish efficient data transfer mechanisms for moving large datasets (e.g., recorded ROS bags, trained models) between local, edge, and cloud environments.

## 5. Software Version Control & Collaboration

*   **Git Repository**: Centralized Git repository (e.g., GitHub, GitLab) for all course materials, student projects, and code.
*   **ROS 2 Workspaces**: Standardized ROS 2 workspace setup for consistent build and execution.
*   **Project Management**: Use tools (e.g., Jira, Trello, GitHub Projects) for tracking project progress, tasks, and issues.
