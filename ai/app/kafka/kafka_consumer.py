from aiokafka import AIOKafkaConsumer
from json import loads
import os
from app.services.llm_feedback import analyze_idea
from app.kafka.kafka_producer import send_feedback


async def consume():
    consumer = AIOKafkaConsumer(
        os.getenv("KAFKA_IDEA_TOPIC"),
        bootstrap_servers=os.getenv("KAFKA_BOOTSTRAP_SERVERS"),
        group_id=os.getenv("KAFKA_GROUP_ID"),
        value_deserializer=lambda v: loads(v.decode("utf-8")),
    )

    await consumer.start()
    print(
        "[Kafka] Consumer started, listening to topic:", os.getenv("KAFKA_IDEA_TOPIC")
    )

    try:
        async for message in consumer:
            idea = message.value
            print(f"[Kafka] Received message: {idea}")

            feedback = await analyze_idea(idea)

            await send_feedback(os.getenv("KAFKA_REPORT_TOPIC"), feedback)

    finally:
        await consumer.stop()
