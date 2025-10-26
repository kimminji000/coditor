from aiokafka import AIOKafkaProducer
from json import dumps
import os

producer = None


async def get_producer():
    global producer
    if not producer:
        producer = AIOKafkaProducer(
            bootstrap_servers=os.getenv("KAFKA_BOOTSTRAP_SERVERS"),
            value_serializer=lambda v: dumps(v).encode("utf-8"),
        )
        await producer.start()
    return producer


async def send_feedback(topic: str, data: dict):
    producer = await get_producer()
    await producer.send_and_wait(topic, data)
    print(f"[Kafka] Sent feedback to topic '{topic}': {data}")
