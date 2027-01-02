use num_traits::ToPrimitive;

#[must_use]
pub fn narrow(value: f64) -> f32 {
    value.to_f32().expect("f64 は f32 に丸められる")
}

#[must_use]
pub fn real(value: usize) -> f64 {
    value.to_f64().expect("整数は f64 に変わる")
}

#[must_use]
pub fn whole(value: f64) -> usize {
    value.to_usize().expect("0 以上の有限な値だけを渡す")
}
