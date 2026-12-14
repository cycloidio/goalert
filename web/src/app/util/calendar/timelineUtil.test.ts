import { getBar, getGaps, getLanes } from './timelineUtil'

describe('getBar', () => {
  const range = { start: 100, end: 200 }

  it('should return the position as fractions of the range', () => {
    expect(getBar({ start: 125, end: 150 }, range)).toEqual({
      left: 0.25,
      width: 0.25,
    })
  })

  it('should clip spans to the range', () => {
    expect(getBar({ start: 0, end: 150 }, range)).toEqual({
      left: 0,
      width: 0.5,
    })
    expect(getBar({ start: 150, end: 500 }, range)).toEqual({
      left: 0.5,
      width: 0.5,
    })
    expect(getBar({ start: 0, end: 500 }, range)).toEqual({
      left: 0,
      width: 1,
    })
  })

  it('should return null for spans outside the range', () => {
    expect(getBar({ start: 0, end: 100 }, range)).toBeNull()
    expect(getBar({ start: 200, end: 300 }, range)).toBeNull()
    expect(getBar({ start: 150, end: 150 }, range)).toBeNull()
    expect(getBar({ start: 0, end: 10 }, { start: 5, end: 5 })).toBeNull()
  })
})

describe('getLanes', () => {
  it('should keep back-to-back spans in one lane', () => {
    expect(
      getLanes([
        { start: 0, end: 10 },
        { start: 10, end: 20 },
        { start: 20, end: 30 },
      ]),
    ).toEqual([0, 0, 0])
  })

  it('should move overlapping spans to another lane', () => {
    expect(
      getLanes([
        { start: 0, end: 30 },
        { start: 10, end: 20 },
        { start: 15, end: 25 },
        { start: 20, end: 40 },
      ]),
    ).toEqual([0, 1, 2, 1])
  })

  it('should return lanes in the order of the input', () => {
    expect(
      getLanes([
        { start: 10, end: 20 },
        { start: 0, end: 15 },
      ]),
    ).toEqual([1, 0])
  })

  it('should handle no spans', () => {
    expect(getLanes([])).toEqual([])
  })
})

describe('getGaps', () => {
  const range = { start: 0, end: 100 }

  it('should return the whole range without spans', () => {
    expect(getGaps([], range)).toEqual([range])
  })

  it('should return nothing when the range is covered', () => {
    expect(
      getGaps(
        [
          { start: -10, end: 50 },
          { start: 50, end: 120 },
        ],
        range,
      ),
    ).toEqual([])
  })

  it('should return gaps before, between and after spans', () => {
    expect(
      getGaps(
        [
          { start: 60, end: 80 },
          { start: 10, end: 40 },
          { start: 30, end: 50 },
        ],
        range,
      ),
    ).toEqual([
      { start: 0, end: 10 },
      { start: 50, end: 60 },
      { start: 80, end: 100 },
    ])
  })

  it('should ignore spans outside the range', () => {
    expect(
      getGaps(
        [
          { start: -50, end: -10 },
          { start: 150, end: 200 },
        ],
        range,
      ),
    ).toEqual([range])
  })
})
