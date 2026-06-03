from langchain.tools import tool
from ..utils.api_client import api_client


@tool
async def get_services() -> str:
    """Get all available services from the booking system."""
    try:
        result = await api_client.get_services()
        if not result.get("success"):
            return "Failed to fetch services."

        services = result["data"]
        if not services:
            return "No services available."

        output_lines = ["Available services:"]
        for svc in services:
            output_lines.append(
                f"- {svc['name']} (ID: {svc['id']}): "
                f"${svc['price']:.2f}, {svc['duration']} min, "
                f"Category: {svc['category']}"
            )
        return "\n".join(output_lines)
    except Exception as e:
        return f"Error fetching services: {str(e)}"


@tool
async def get_service_details(service_name: str) -> str:
    """Get details for a specific service by name (case-insensitive partial match).

    Args:
        service_name: The name of the service to look up
    """
    try:
        result = await api_client.get_services()
        if not result.get("success"):
            return "Failed to fetch services."

        services = result["data"]
        matching = [
            s
            for s in services
            if service_name.lower() in s["name"].lower()
        ]

        if not matching:
            return f"No service found matching '{service_name}'."

        output_lines = []
        for svc in matching:
            output_lines.append(
                f"Service: {svc['name']}\n"
                f"  ID: {svc['id']}\n"
                f"  Description: {svc.get('description', 'N/A')}\n"
                f"  Duration: {svc['duration']} minutes\n"
                f"  Price: ${svc['price']:.2f}\n"
                f"  Category: {svc['category']}"
            )
        return "\n\n".join(output_lines)
    except Exception as e:
        return f"Error fetching service details: {str(e)}"
