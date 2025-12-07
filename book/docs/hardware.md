# Hardware & Lab Architecture

This section details the recommended hardware configurations and lab architecture for the Physical AI & Humanoid Robotics capstone course. The tiered approach allows for flexibility based on institutional resources and student access, while ensuring sufficient computational power for simulation and robot control.

## 1. Workstations (Development & Simulation)

High-performance workstations are crucial for running complex simulations (Isaac Sim, Gazebo) and training AI models.

| Component      | Entry-Level (Minimum)                         | Recommended (Optimal)                         |
| :------------- | :-------------------------------------------- | :-------------------------------------------- |
| **CPU**        | Intel Core i7 (10th Gen) / AMD Ryzen 7 (3000 series) | Intel Core i9 (12th Gen+) / AMD Ryzen 9 (5000 series+) |
| **RAM**        | 32 GB DDR4                                    | 64 GB DDR4/DDR5                               |
| **GPU**        | NVIDIA RTX 3060 (12GB VRAM)                   | NVIDIA RTX 4080 / RTX A5000 (16GB+ VRAM)      |
| **Storage**    | 1 TB NVMe SSD                                 | 2 TB NVMe SSD                                 |
| **OS**         | Ubuntu 20.04 LTS / 22.04 LTS                  | Ubuntu 20.04 LTS / 22.04 LTS                  |

## 2. Edge AI Kits (On-Robot Deployment)

NVIDIA Jetson platforms provide the necessary compute at the edge for deploying AI models directly onto robots.

| Kit             | Use Case                                  | Key Features                                  |
| :-------------- | :---------------------------------------- | :-------------------------------------------- |
| **Jetson Nano** | Entry-level projects, basic perception    | 472 GFLOPS, 4 GB LPDDR4, USB 3.2, CSI/PCIe    |
| **Jetson Xavier NX** | Mid-range projects, advanced perception, Nav2 | 21 TOPS, 8 GB LPDDR4x, USB 3.2, CSI/PCIe      |
| **Jetson AGX Orin Dev Kit** | High-performance, complex VLA models, multiple sensors | 275 TOPS, 32 GB LPDDR5, 12x MIPI CSI, PCIe Gen4 |

## 3. Sensors

Essential sensors for robot perception and interaction.

*   **RealSense Depth Camera**: Intel RealSense D435i or D455 (RGB-D data, IMU).
*   **IMU**: Inertial Measurement Unit (often integrated into robot bases or Jetson kits).
*   **Microphone Array**: For voice input with VLA models (e.g., ReSpeaker Mic Array).

## 4. Robot Options (for Capstone Project)

A range of robot platforms can be utilized, from low-cost mobile bases to more advanced humanoid systems.

| Robot Type      | Description                                       | Cost (Approx.) | Control Interface |
| :-------------- | :------------------------------------------------ | :------------- | :---------------- |
| **Mobile Robot Base** | Differential drive or omnidirectional platform | Low ($100-$500) | ROS 2             |
| **Robot Arm (e.g., WidowX 250)** | 6-DOF manipulator for pick-and-place tasks | Medium ($1500-$3000) | ROS 2             |
| **Mini Humanoid (e.g., Robotis OP3)** | Small bipedal robot for locomotion & interaction | High ($10000+) | ROS 2             |
| **Research Humanoid (e.g., Unitree H1)** | Advanced humanoid for complex embodied AI | Very High ($50000+) | ROS 2, proprietary |

## 5. Cloud Options (Optional for Simulation)

For students without access to high-end local workstations, cloud resources can provide access to powerful GPUs for simulation and training.

*   **AWS**: EC2 instances (e.g., g5/g6 families with NVIDIA A10G/H100 GPUs) for NVIDIA Isaac Sim, or AWS RoboMaker for managed Gazebo simulations.
*   **Azure**: Azure Virtual Machines (N-series with NVIDIA GPUs) for similar purposes.

**Latency Caveat**: When using cloud-based simulation, students should be aware of potential network latency impacts on real-time control, especially for human-in-the-loop experiments. Offline deployment flows and robust control loops are crucial.
