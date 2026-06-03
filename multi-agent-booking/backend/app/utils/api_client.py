import httpx
from ..config import BOOKING_API_URL


class BookingAPIClient:
    def __init__(self):
        self.base_url = BOOKING_API_URL

    async def get_services(self) -> dict:
        async with httpx.AsyncClient() as client:
            response = await client.get(f"{self.base_url}/services")
            response.raise_for_status()
            return response.json()

    async def get_staff(self) -> dict:
        async with httpx.AsyncClient() as client:
            response = await client.get(f"{self.base_url}/staff")
            response.raise_for_status()
            return response.json()

    async def check_availability(
        self, service_id: str, date: str, staff_id: str | None = None
    ) -> dict:
        params: dict[str, str] = {"service_id": service_id, "date": date}
        if staff_id:
            params["staff_id"] = staff_id
        async with httpx.AsyncClient() as client:
            response = await client.get(
                f"{self.base_url}/availability", params=params
            )
            response.raise_for_status()
            return response.json()

    async def create_appointment(self, booking_data: dict) -> dict:
        async with httpx.AsyncClient() as client:
            response = await client.post(
                f"{self.base_url}/appointments", json=booking_data
            )
            response.raise_for_status()
            return response.json()

    async def get_appointment(self, appointment_id: str) -> dict:
        async with httpx.AsyncClient() as client:
            response = await client.get(
                f"{self.base_url}/appointments/{appointment_id}"
            )
            response.raise_for_status()
            return response.json()

    async def cancel_appointment(self, appointment_id: str) -> dict:
        async with httpx.AsyncClient() as client:
            response = await client.delete(
                f"{self.base_url}/appointments/{appointment_id}"
            )
            response.raise_for_status()
            return response.json()

    async def reschedule_appointment(
        self, appointment_id: str, new_datetime: str
    ) -> dict:
        async with httpx.AsyncClient() as client:
            response = await client.put(
                f"{self.base_url}/appointments/{appointment_id}",
                json={"appointmentDateTime": new_datetime},
            )
            response.raise_for_status()
            return response.json()

    async def get_customer(self, phone: str) -> dict:
        async with httpx.AsyncClient() as client:
            response = await client.get(
                f"{self.base_url}/customers", params={"phone": phone}
            )
            response.raise_for_status()
            return response.json()

    async def create_customer(self, customer_data: dict) -> dict:
        async with httpx.AsyncClient() as client:
            response = await client.post(
                f"{self.base_url}/customers", json=customer_data
            )
            response.raise_for_status()
            return response.json()


api_client = BookingAPIClient()
