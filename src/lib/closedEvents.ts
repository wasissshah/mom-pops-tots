// Events closed from the website side. Add an id to close an event, remove it to reopen.
export const CLOSED_EVENTS: Record<number, string> = {
    18: "Thank you for joining us at the Winter Picnic, the event page is now closed. Thank you",
    20: "Thank you for joining us at the Winter Picnic, the event page is now closed. Thank you",
};

export const closedMessage = (id: number) => CLOSED_EVENTS[id];