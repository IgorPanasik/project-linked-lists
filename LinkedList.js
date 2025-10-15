import Node from './Node.js';

class LinkedList {
	constructor() {
		this.head = null;
		this.length = 0;
	}

	append(value) {
		const newNode = new Node(value);
		if (!this.head) {
			this.head = newNode;
		} else {
			let current = this.head;

			while (current.nextNode) {
				current = current.nextNode;
			}
			current.nextNode = newNode;
		}
		this.length++;
	}

	prepend(value) {
		const newNode = new Node(value);
		newNode.nextNode = this.head;
		this.head = newNode;
		this.length++;
	}

	size() {
		return this.length;
	}

	getHead() {
		return this.head;
	}

	tail() {
		if (!this.head) return null;
		let current = this.head;

		while (current.nextNode) {
			current = current.nextNode;
		}
		return current;
	}

	at(index) {
		if (index < 0 || index >= this.length) return null;
		let current = this.head;
		let i = 0;

		while (i < index) {
			current = current.nextNode;
			i++;
		}
		return current;
	}

	pop() {
		if (!this.head) return null;

		if (!this.head.nextNode) {
			let onlyNode = this.head;
			this.head = null;
			this.length--;
			return onlyNode;
		}

		let current = this.head;
		let prevNode = null;

		while (current.nextNode) {
			prevNode = current;
			current = current.nextNode;
		}

		prevNode.nextNode = null;
		this.length--;
		return current;
	}

	contains(value) {
		if (!this.head) return false;
		let current = this.head;

		while (current) {
			if (current.value === value) return true;
			current = current.nextNode;
		}
		return false;
	}

	find(value) {
		if (!this.head) return null;
		let current = this.head;
		let index = 0;

		while (current) {
			if (current.value === value) return index;
			current = current.nextNode;
			index++;
		}
		return null;
	}

	toString() {
		if (!this.head) return null;
		let current = this.head;
		let resultString = '';

		while (current) {
			resultString += `( ${current.value} ) -> `;
			current = current.nextNode;
		}

		resultString += 'null';
		return resultString;
	}

	insertAt(value, index) {
		if (index < 0 || index > this.length) return null;
		if (index === 0) {
			this.prepend(value);
			return;
		}
		if (index === this.length) {
			this.append(value);
			return;
		}

		let newNode = new Node(value);
		let current = this.head;

		let i = 0;
		while (i < index - 1) {
			current = current.nextNode;
			i++;
		}

		newNode.nextNode = current.nextNode;
		current.nextNode = newNode;
		this.length++;
	}

	removeAt(index) {
		if (index < 0 || index >= this.length) return null;
		if (index === this.length - 1) return this.pop();
		if (index === 0) {
			this.head = this.head.nextNode;
			this.length--;
		}

		if (!this.head) return null;
		let current = this.head;
		let i = 0;

		while (i < index - 1) {
			current = current.nextNode;
			i++;
		}

		let toRemove = current.nextNode;
		current.nextNode = toRemove.nextNode;
		this.length--;
	}
}

export default LinkedList;
