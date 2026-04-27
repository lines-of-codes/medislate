export interface ObjectWithId {
	id: number;
	[key: string]: any;
}

export function removeDupes<T extends ObjectWithId>(arr: Array<T | null>) {
	return arr.filter(
		(value, index, self) =>
			value === null || self.findIndex((v) => v?.id === value?.id) === index,
	);
}
