# VPS Bootstrap

Status: draft  
Scope: Debian/Ubuntu VPS; check the provider image before applying.

1. Update the system and install only required packages.
2. Create a non-root operator account with SSH key access.
3. Verify key login in a second session before disabling password SSH authentication.
4. Enable a host firewall with only required ports.
5. Configure security updates and time synchronization.
6. Install the supervisor or container runtime selected by the project decision.
7. Record image version, region, public IP, DNS, ports, and recovery contact in the project deployment record.

Validate with a second SSH session, firewall/listening-port checks, and one reboot. Store a tested recovery path before production traffic.
